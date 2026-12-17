import pandas as pd
import xgboost as xgb
from sklearn.model_selection import train_test_split

LIKED_RATING = 4
WANTED_TAGS = {"price": "Free", "prize": "Prize", "deal": "Deal"}
TEST_SIZE = 0.2
RANDOM_STATE = 42
BASE_FEATURES = ["price_dkk", "tag_match", "tag_rating", "has_wanted_tag", "quiz_avg_rating"]


def read_reference_data(ratings_file, users_file, quizzes_file):
    ratings = pd.read_csv(ratings_file)
    users = pd.read_csv(users_file).set_index("person_id")
    quizzes = pd.read_json(quizzes_file).set_index("id")
    return ratings, users, quizzes


def combine_ratings(survey_ratings, app_ratings, quizzes):
    all_ratings = pd.concat([survey_ratings, app_ratings], ignore_index=True)
    return all_ratings[all_ratings["quiz_id"].isin(quizzes.index)].reset_index(drop=True)


def build_training_table(ratings, users, quizzes):
    rows = [build_row(rating, ratings, users, quizzes) for _, rating in ratings.iterrows()]
    return pd.get_dummies(pd.DataFrame(rows), columns=["day"], dtype=int)


def build_row(rating, ratings, users, quizzes):
    is_same_person = ratings["person_id"] == rating["person_id"]
    logbook = ratings[is_same_person & (ratings["quiz_id"] != rating["quiz_id"])]
    quiz = quizzes.loc[rating["quiz_id"]]
    quiz_tags = set(quiz["tags"])
    seen_tags = set(quizzes.loc[logbook["quiz_id"], "tags"].explode())
    shares_tag = logbook["quiz_id"].map(lambda quiz_id: bool(quiz_tags & set(quizzes.loc[quiz_id, "tags"])))
    similar_ratings = logbook.loc[shares_tag, "rating"]
    return {
        "quiz_id": rating["quiz_id"],
        "rating": rating["rating"],
        "day": quiz["days"][0],
        "price_dkk": quiz["priceDkk"],
        "tag_match": len(quiz_tags & seen_tags) / len(quiz_tags),
        "tag_rating": similar_ratings.mean() if len(similar_ratings) else 0,
        "has_wanted_tag": int(find_wanted_tag(rating["person_id"], users) in quiz_tags),
        "likes_quiz": int(rating["rating"] >= LIKED_RATING),
    }


def find_wanted_tag(person_id, users):
    if person_id not in users.index:
        return None
    return WANTED_TAGS.get(users.loc[person_id, "matters_most"])


def split_with_quiz_average(table):
    train_rows, test_rows = train_test_split(table, test_size=TEST_SIZE, random_state=RANDOM_STATE)
    quiz_average = train_rows.groupby("quiz_id")["rating"].mean()
    default_quiz_rating = float(quiz_average.mean())
    train_rows = train_rows.assign(quiz_avg_rating=train_rows["quiz_id"].map(quiz_average))
    unseen_quiz_filled = test_rows["quiz_id"].map(quiz_average).fillna(default_quiz_rating)
    return train_rows, test_rows.assign(quiz_avg_rating=unseen_quiz_filled), default_quiz_rating


def list_feature_names(table):
    return BASE_FEATURES + [column for column in table.columns if column.startswith("day_")]


def fit_xgboost(train_rows, feature_names):
    model = xgb.XGBClassifier(objective="binary:logistic", n_estimators=100, learning_rate=0.1, max_depth=4, random_state=RANDOM_STATE)
    return model.fit(train_rows[feature_names].values, train_rows["likes_quiz"].values)


def score_model(model, feature_names, rows):
    features = rows.reindex(columns=feature_names, fill_value=0)
    return float(model.score(features.values, rows["likes_quiz"].values))


def train_new_model(table):
    train_rows, test_rows, default_quiz_rating = split_with_quiz_average(table)
    feature_names = list_feature_names(table)
    model = fit_xgboost(train_rows, feature_names)
    return {
        "model": model,
        "feature_names": feature_names,
        "default_quiz_rating": default_quiz_rating,
        "accuracy": score_model(model, feature_names, test_rows),
        "rows": len(table),
    }, test_rows


def beats_guessing_most_frequent(new_model, test_rows):
    share_liked = float(test_rows["likes_quiz"].mean())
    most_frequent_guess_accuracy = max(share_liked, 1 - share_liked)
    return new_model["accuracy"] > most_frequent_guess_accuracy, most_frequent_guess_accuracy
