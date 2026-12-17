"""Træner XGBoost med samme data, features og split som notebooken og gemmer modellen til serveren."""
import joblib
import pandas as pd
import xgboost as xgb
from pathlib import Path
from sklearn.model_selection import train_test_split

ML_FOLDER = Path(__file__).resolve().parent.parent
QUIZZES_FILE = ML_FOLDER.parent / "app" / "data" / "quizzes.json"
MODEL_FILE = Path(__file__).resolve().parent / "model.joblib"
LIKED_RATING = 4
WANTED_TAGS = {"price": "Free", "prize": "Prize", "deal": "Deal"}

ratings = pd.read_csv(ML_FOLDER / "ratings.csv")
users = pd.read_csv(ML_FOLDER / "users.csv").set_index("person_id")
quizzes = pd.read_json(QUIZZES_FILE).set_index("id")


def build_row(rating):
    is_same_person = ratings["person_id"] == rating["person_id"]
    logbook = ratings[is_same_person & (ratings["quiz_id"] != rating["quiz_id"])]
    quiz = quizzes.loc[rating["quiz_id"]]
    quiz_tags = set(quiz["tags"])
    seen_tags = set(quizzes.loc[logbook["quiz_id"], "tags"].explode())
    shares_tag = logbook["quiz_id"].map(lambda quiz_id: bool(quiz_tags & set(quizzes.loc[quiz_id, "tags"])))
    similar_ratings = logbook.loc[shares_tag, "rating"]
    wanted_tag = WANTED_TAGS.get(users.loc[rating["person_id"], "matters_most"])
    return {
        "quiz_id": rating["quiz_id"],
        "rating": rating["rating"],
        "day": quiz["days"][0],
        "price_dkk": quiz["priceDkk"],
        "tag_match": len(quiz_tags & seen_tags) / len(quiz_tags),
        "tag_rating": similar_ratings.mean() if len(similar_ratings) else 0,
        "has_wanted_tag": int(wanted_tag in quiz_tags),
        "likes_quiz": int(rating["rating"] >= LIKED_RATING),
    }


dataFrame = pd.DataFrame([build_row(rating) for _, rating in ratings.iterrows()])
dataFrame = pd.get_dummies(dataFrame, columns=["day"], dtype=int)

train_rows, test_rows = train_test_split(dataFrame, test_size=0.2, random_state=42)

quiz_average = train_rows.groupby("quiz_id")["rating"].mean()
default_quiz_rating = quiz_average.mean()
train_rows = train_rows.assign(quiz_avg_rating=train_rows["quiz_id"].map(quiz_average))
test_rows = test_rows.assign(quiz_avg_rating=test_rows["quiz_id"].map(quiz_average).fillna(default_quiz_rating))

feature_names = ["price_dkk", "tag_match", "tag_rating", "has_wanted_tag", "quiz_avg_rating"]
feature_names += [column for column in dataFrame.columns if column.startswith("day_")]

model = xgb.XGBClassifier(objective="binary:logistic", n_estimators=100, learning_rate=0.1, max_depth=4, random_state=42)
model.fit(train_rows[feature_names].values, train_rows["likes_quiz"].values)

joblib.dump({"model": model, "feature_names": feature_names, "default_quiz_rating": float(default_quiz_rating)}, MODEL_FILE)
accuracy = model.score(test_rows[feature_names].values, test_rows["likes_quiz"].values)
print(f"Gemt {MODEL_FILE.name}. Accuracy på testrækkerne: {accuracy:.4f}")
