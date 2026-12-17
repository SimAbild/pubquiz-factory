from pathlib import Path
from typing import Literal

import joblib
import numpy as np
from fastapi import FastAPI
from pydantic import BaseModel, Field

MODEL_FILE = Path(__file__).resolve().parent / "model.joblib"
LIKES_THRESHOLD = 0.5

saved = joblib.load(MODEL_FILE)
model = saved["model"]
feature_names = saved["feature_names"]
default_quiz_rating = saved["default_quiz_rating"]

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
    values = quiz.model_dump()
    values["quiz_avg_rating"] = values["quiz_avg_rating"] or default_quiz_rating
    values[f"day_{values.pop('day')}"] = 1
    return [[values.get(name, 0) for name in feature_names]]


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/predict", response_model=Suggestion)
def predict(quiz: QuizFeatures):
    probability = float(model.predict_proba(np.array(build_feature_row(quiz)))[0][1])
    return Suggestion(likes_quiz=probability >= LIKES_THRESHOLD, probability=round(probability, 3))
