import joblib
from pathlib import Path

from model_training import build_training_table, read_reference_data, train_new_model

ML_FOLDER = Path(__file__).resolve().parent.parent
QUIZZES_FILE = ML_FOLDER.parent / "app" / "data" / "quizzes.json"
MODEL_FILE = Path(__file__).resolve().parent / "model.joblib"

ratings, users, quizzes = read_reference_data(ML_FOLDER / "ratings.csv", ML_FOLDER / "users.csv", QUIZZES_FILE)
new_model, _ = train_new_model(build_training_table(ratings, users, quizzes))

joblib.dump(new_model, MODEL_FILE)
print(f"Gemt {MODEL_FILE.name}. Accuracy på testrækkerne: {new_model['accuracy']:.4f}")
