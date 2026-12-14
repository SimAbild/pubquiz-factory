# Spec-skabelon — eksempler

## Eksempel 1: ny quiz

### Admin-besked

Steel House holder quiz hver tirsdag kl 20:00
det er gratis og , der findes ingen deals, man vinder 1 øl. kilde: https://www.steelhousecopenhagen.com/da/events/quiz-night

### AI'ens svar

```json
{
  "understanding": "Admin vil tilføje en ny gratis quiz på Steel House Copenhagen hver tirsdag kl. 20:00. Ingen deals, vinderen får 1 øl.",
  "quiz": {
    "id": "steel-house",
    "name": "Steel House",
    "venue": "Steel House Copenhagen",
    "address": "Herholdtsgade 6, 1605 København V",
    "latitude": null,
    "longitude": null,
    "days": ["Tuesday"],
    "startTime": "20:00",
    "endTime": "21:30",
    "priceDkk": 0,
    "priceNote": null,
    "deal": null,
    "prize": "1 beer",
    "signUpType": "drop-in",
    "signUpUrl": null,
    "quizUrl": "https://www.steelhousecopenhagen.com/da/events/quiz-night",
    "tags": ["Free", "Prize", "Drop-in"]
  },
  "sources": {
    "days": "prompt + link",
    "startTime": "prompt + link",
    "endTime": "link",
    "address": "link",
    "priceDkk": "prompt",
    "deal": "prompt",
    "prize": "prompt + link",
    "signUpType": "link"
  },
  "uiChange": "no",
  "similarQuizzes": [],
  "newTags": [],
  "questions": [],
  "acceptanceCriteria": [
    "Valideringen af quizzes.json består",
    "Steel House vises under Tuesday i appen",
    "Kortet viser 20:00 · Free og tags Free, Prize, Drop-in"
  ]
}
```

## Eksempel 2: rettelse af en quiz, der findes

### Admin-besked

Ret navnet på Golles Quiz til Cucaracha Bar – Golle's Quiz

### AI'ens svar

```json
{
  "understanding": "Admin vil rette navnet på Golles Quiz til \"Cucaracha Bar – Golle's Quiz\". Kun navnet ændres, og id'et er det samme.",
  "quiz": {
    "id": "golles-quiz-cucaracha",
    "name": "Cucaracha Bar – Golle's Quiz",
    "venue": "Cucaracha Bar",
    "address": "Gothersgade 41, 1123 København K",
    "latitude": 55.682333,
    "longitude": 12.58161,
    "days": ["Wednesday"],
    "startTime": "19:00",
    "endTime": "21:30",
    "priceDkk": 50,
    "priceNote": "per person",
    "deal": "Free Grøn Tuborg from 19:00 to 20:00, included in the 50 kr",
    "prize": "Prizes for the top 3 teams",
    "signUpType": "sms",
    "signUpUrl": null,
    "quizUrl": "https://cucaracha.dk/copenhagen/quiz",
    "tags": ["Deal", "Prize", "SMS sign-up", "First come first served"]
  },
  "sources": {
    "name": "prompt"
  },
  "uiChange": "no",
  "similarQuizzes": [{ "id": "golles-quiz-cucaracha", "name": "Golles Quiz", "score": 1, "possibleDuplicate": true }],
  "newTags": [],
  "questions": [],
  "acceptanceCriteria": [
    "Valideringen af quizzes.json består",
    "Der er stadig kun én quiz hos Cucaracha Bar om onsdagen",
    "Quizzen hedder Cucaracha Bar – Golle's Quiz i quizzes.json"
  ]
}
```

## Om `newTags`

`newTags` er tom, når alle tags findes i `tags.json`. Foreslår AI'en et nyt tag, står det både i `quiz.tags` og her med samme felter som i `tags.json`:

```json
"newTags": [{ "name": "Music quiz", "description": "The questions are about music." }]
```
