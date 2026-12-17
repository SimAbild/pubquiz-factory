import threading
import time
from pathlib import Path
from typing import Literal

import joblib
import numpy as np
from fastapi import BackgroundTasks, FastAPI, Header, HTTPException
from google.auth.transport import requests as google_requests
from google.oauth2 import id_token
from pydantic import BaseModel, Field

import firestore_service
from model_training import beats_guessing_most_frequent, build_training_table, combine_ratings, read_reference_data, train_new_model

APP_FOLDER = Path(__file__).resolve().parent
BUNDLED_MODEL_FILE = APP_FOLDER / "model.joblib"
DATA_FOLDER = APP_FOLDER / "data"
FIREBASE_PROJECT_ID = "pubquiz-factory"
LIKES_THRESHOLD = 0.5
MIN_SECONDS_BETWEEN_TRAININGS = 20
BEARER_PREFIX = "Bearer "


def load_starting_model():
    try:
        saved = firestore_service.load_saved_model()
        if saved is not None:
            return saved
    except Exception:
        pass
    return joblib.load(BUNDLED_MODEL_FILE)


current = {"saved": load_starting_model(), "last_training": 0.0, "last_result": None}
training_lock = threading.Lock()

app = FastAPI(title="Pubquiz Suggest")


class QuizFeatures(BaseModel):
    price_dkk: float = Field(ge=0)
    tag_match: float = Field(ge=0, le=1)
    tag_rating: float = Field(ge=0, le=5)
    has_wanted_tag: Literal[0, 1]
    quiz_avg_rating: float | None = Field(default=None, ge=1, le=5)
    day: Literal["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]


class Suggestion(BaseModel):
    likes_quiz: bool
    probability: float


def build_feature_row(quiz: QuizFeatures):
    saved = current["saved"]
    values = quiz.model_dump()
    values["quiz_avg_rating"] = values["quiz_avg_rating"] or saved["default_quiz_rating"]
    values[f"day_{values.pop('day')}"] = 1
    return [[values.get(name, 0) for name in saved["feature_names"]]]


def verify_signed_in_user(authorization):
    if not authorization or not authorization.startswith(BEARER_PREFIX):
        raise HTTPException(status_code=401, detail="Mangler login")
    try:
        id_token.verify_firebase_token(authorization[len(BEARER_PREFIX):], google_requests.Request(), audience=FIREBASE_PROJECT_ID)
    except ValueError:
        raise HTTPException(status_code=401, detail="Ugyldigt login")


def retrain_from_all_ratings():
    with training_lock:
        if time.time() - current["last_training"] < MIN_SECONDS_BETWEEN_TRAININGS:
            return
        current["last_training"] = time.time()
        survey_ratings, users, quizzes = read_reference_data(DATA_FOLDER / "ratings.csv", DATA_FOLDER / "users.csv", DATA_FOLDER / "quizzes.json")
        all_ratings = combine_ratings(survey_ratings, firestore_service.fetch_app_ratings(), quizzes)
        new_model, test_rows = train_new_model(build_training_table(all_ratings, users, quizzes))
        is_replaced, guessing_accuracy = beats_guessing_most_frequent(new_model, test_rows)
        if is_replaced:
            firestore_service.save_model(new_model)
            current["saved"] = new_model
        current["last_result"] = {"replaced": is_replaced, "new_accuracy": new_model["accuracy"], "guessing_accuracy": guessing_accuracy, "rows": new_model["rows"]}


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/model")
def describe_model():
    saved = current["saved"]
    return {"accuracy": saved.get("accuracy"), "rows": saved.get("rows"), "last_retraining": current["last_result"]}


@app.post("/predict", response_model=Suggestion)
def predict(quiz: QuizFeatures):
    probability = float(current["saved"]["model"].predict_proba(np.array(build_feature_row(quiz)))[0][1])
    return Suggestion(likes_quiz=probability >= LIKES_THRESHOLD, probability=round(probability, 3))


@app.post("/retrain", status_code=202)
def retrain(background_tasks: BackgroundTasks, authorization: str | None = Header(default=None)):
    verify_signed_in_user(authorization)
    background_tasks.add_task(retrain_from_all_ratings)
    return {"status": "started"}
