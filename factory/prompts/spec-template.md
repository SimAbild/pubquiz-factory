# Spec-skabelon — eksempel

## Admin-besked

Steel House holder quiz hver tirsdag kl 20:00
det er gratis og , der findes ingen deals, man vinder 1 øl. kilde: https://www.steelhousecopenhagen.com/da/events/quiz-night

## AI'ens svar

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
  "questions": [],
  "acceptanceCriteria": [
    "Valideringen af quizzes.json består",
    "Steel House vises under Tuesday i appen",
    "Kortet viser 20:00 · Free og tags Free, Prize, Drop-in"
  ]
}
```
