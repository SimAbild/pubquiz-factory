import base64
import io
from functools import lru_cache
from datetime import datetime, timezone

import joblib
import pandas as pd
from google.cloud import firestore

RATINGS_COLLECTION = "ratings"
MODELS_COLLECTION = "models"
MODEL_DOCUMENT = "suggest"

@lru_cache(maxsize=1)
def get_database():
    return firestore.Client()


def fetch_app_ratings():
    documents = get_database().collection(RATINGS_COLLECTION).stream()
    rows = [{"person_id": data["userId"], "quiz_id": data["quizId"], "rating": data["rating"]} for data in (document.to_dict() for document in documents)]
    return pd.DataFrame(rows, columns=["person_id", "quiz_id", "rating"])


def load_saved_model():
    document = get_database().collection(MODELS_COLLECTION).document(MODEL_DOCUMENT).get()
    if not document.exists:
        return None
    data = document.to_dict()
    saved = joblib.load(io.BytesIO(base64.b64decode(data["model_base64"])))
    return saved


def save_model(saved):
    buffer = io.BytesIO()
    joblib.dump(saved, buffer)
    get_database().collection(MODELS_COLLECTION).document(MODEL_DOCUMENT).set({
        "model_base64": base64.b64encode(buffer.getvalue()).decode("ascii"),
        "accuracy": saved["accuracy"],
        "rows": saved["rows"],
        "trained_at": datetime.now(timezone.utc),
    })
