import csv
import json
import random
from pathlib import Path
from statistics import mean

QUIZZES_FILE = Path(__file__).parent.parent / "app" / "data" / "quizzes.json"
OUTPUT_FILE = Path(__file__).parent / "pubquiz_interactions.csv"

RANDOM_SEED = 42
NUMBER_OF_USERS = 100
SHARE_OF_REGISTERED_USERS = 0.6

BASE_ATTENDANCE_CHANCE = 0.08
MATCH_ATTENDANCE_BONUS = 0.5
RETURNING_GUEST_BONUS = 0.15
CHEAP_PRICE_LIMIT_DKK = 20

USER_TYPES = {
    "competitive": {"League", "Prize"},
    "casual": {"Drop-in", "Free", "No sign-up"},
    "budget": {"Free", "Deal"},
}


def load_quizzes():
    with open(QUIZZES_FILE, encoding="utf-8") as file:
        return json.load(file)


def create_registered_users():
    users = []
    for user_number in range(1, NUMBER_OF_USERS + 1):
        is_registered = random.random() < SHARE_OF_REGISTERED_USERS
        user_type = random.choice(list(USER_TYPES))
        if is_registered:
            users.append({"user_id": f"user-{user_number:03d}", "user_type": user_type})
    return users


def preference_match(user_type, quiz):
    liked_tags = USER_TYPES[user_type]
    quiz_tags = set(quiz["tags"])
    if not quiz_tags:
        return 0
    match = len(quiz_tags & liked_tags) / len(quiz_tags)
    is_cheap = quiz["priceDkk"] is not None and quiz["priceDkk"] <= CHEAP_PRICE_LIMIT_DKK
    if user_type == "budget" and is_cheap:
        match = min(1, match + 0.3)
    return match


def attends(user_type, quiz, has_been_before=False):
    chance = BASE_ATTENDANCE_CHANCE + MATCH_ATTENDANCE_BONUS * preference_match(user_type, quiz)
    if has_been_before:
        chance += RETURNING_GUEST_BONUS
    return random.random() < chance


def rating_for(user_type, quiz):
    expected_rating = 2.5 + 2.5 * preference_match(user_type, quiz)
    rating = round(random.gauss(expected_rating, 0.8))
    return max(1, min(5, rating))


def simulate_past_logbook(users, quizzes):
    logbook = []
    for user in users:
        for quiz in quizzes:
            if attends(user["user_type"], quiz):
                logbook.append({
                    "user_id": user["user_id"],
                    "quiz_id": quiz["id"],
                    "rating": rating_for(user["user_type"], quiz),
                })
    return logbook


def entries_of_user(logbook, user_id):
    return [entry for entry in logbook if entry["user_id"] == user_id]


def tag_match(quiz, user_entries, quizzes_by_id):
    if not quiz["tags"]:
        return 0
    seen_tags = set()
    for entry in user_entries:
        seen_tags.update(quizzes_by_id[entry["quiz_id"]]["tags"])
    return len(set(quiz["tags"]) & seen_tags) / len(quiz["tags"])


def tag_rating(quiz, user_entries, quizzes_by_id):
    ratings = [
        entry["rating"]
        for entry in user_entries
        if set(quizzes_by_id[entry["quiz_id"]]["tags"]) & set(quiz["tags"])
    ]
    return mean(ratings) if ratings else 0


def average_quiz_ratings(logbook, quizzes):
    overall_average = mean(entry["rating"] for entry in logbook)
    averages = {}
    for quiz in quizzes:
        ratings = [entry["rating"] for entry in logbook if entry["quiz_id"] == quiz["id"]]
        averages[quiz["id"]] = mean(ratings) if ratings else overall_average
    return averages


def build_rows(users, quizzes, past_logbook):
    quizzes_by_id = {quiz["id"]: quiz for quiz in quizzes}
    quiz_ratings = average_quiz_ratings(past_logbook, quizzes)
    rows = []
    for user in users:
        user_entries = entries_of_user(past_logbook, user["user_id"])
        visited_quiz_ids = {entry["quiz_id"] for entry in user_entries}
        for quiz in quizzes:
            has_been_before = quiz["id"] in visited_quiz_ids
            rows.append({
                "user_id": user["user_id"],
                "user_type": user["user_type"],
                "quiz_id": quiz["id"],
                "day": quiz["days"][0],
                "price_dkk": quiz["priceDkk"],
                "tag_match": round(tag_match(quiz, user_entries, quizzes_by_id), 3),
                "tag_rating": round(tag_rating(quiz, user_entries, quizzes_by_id), 3),
                "quiz_rating": round(quiz_ratings[quiz["id"]], 3),
                "user_logs": len(user_entries),
                "been_before": int(has_been_before),
                "attends_next_month": int(attends(user["user_type"], quiz, has_been_before)),
            })
    return rows


def save_rows(rows):
    with open(OUTPUT_FILE, "w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)


def main():
    random.seed(RANDOM_SEED)
    quizzes = load_quizzes()
    users = create_registered_users()
    past_logbook = simulate_past_logbook(users, quizzes)
    rows = build_rows(users, quizzes, past_logbook)
    save_rows(rows)
    attending = sum(row["attends_next_month"] for row in rows)
    print(f"Saved {len(rows)} rows for {len(users)} users to {OUTPUT_FILE.name} ({attending} attend next month)")


if __name__ == "__main__":
    main()
