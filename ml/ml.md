# Machine Learning: kan brugeren lide pubquizzen?

Notebook: [ml/quiz_recommendation.ipynb](../ml/quiz_recommendation.ipynb) (følger `XGBoost_Bank.ipynb` fra lektion 9).

## 1. Problemet

Pubquiz-appen skal kunne foreslå en quiz, brugeren ikke har prøvet. Modellen gætter, om brugeren vil give en quiz 4 eller 5 ud fra brugerens andre ratings.

## 2. Datasættet

15 rigtige personer har hver ratet de samme 5 quizzer (75 ratings) og svaret på, hvad der trækker dem mest til en quiz. Quizzernes tags, pris og ugedag kommer fra appen.

![Data hentes og tjekkes for manglende værdier](billeder/ml-data.png)

Ingen kolonner har manglende værdier.

## 3. Forberedelse af data

Hver rating bliver til én række. Quizzen gemmes væk, og personens andre quizzer er logbogen.

| Feature | Betydning |
|---|---|
| `tag_match` | Andel af quizzens tags, som personen har mødt før |
| `tag_rating` | Personens gennemsnitsrating af quizzer med samme tags |
| `priority_match` | Har quizzen det, personen går efter (pris, præmie, tilbud)? |
| `price_dkk`, `day` | Fra appen |

`day` laves om til 0/1-kolonner med `get_dummies`. Data deles 80/20 i træning og test: 60 og 15 rækker.

## 4. Decision tree

Træet stiller ja/nej-spørgsmål og vælger i hver knude det spørgsmål, der giver de reneste grupper (lavest `gini`). Ja går til venstre, nej til højre.

![Det trænede decision tree](billeder/ml-trae.png)

Det vigtigste spørgsmål er `tag_rating` (rating af lignende). `max_depth=4` begrænser træet til 4 spørgsmål i træk.

```text
              precision    recall  f1-score   support
           0       0.89      0.89      0.89         9
           1       0.83      0.83      0.83         6
    accuracy                           0.87        15
```

![Feature importance, decision tree](billeder/ml-importance-trae.png)

`tag_rating` står for ca. 70 % af træets beslutninger. Pris bruges ikke.

## 5. XGBoost

XGBoost bygger mange små træer efter hinanden, hvor hvert nyt træ retter fejlene fra de forrige.

```text
              precision    recall  f1-score   support
           0       1.00      0.78      0.88         9
           1       0.75      1.00      0.86         6
    accuracy                           0.87        15
```

![Feature importance, XGBoost, målt på gain](billeder/ml-importance-xgboost.png)

Her måles, hvor meget hver feature **forbedrer** modellen. XGBoost fordeler vægten på `tag_match`, `tag_rating` og pris, hvor det enkelte træ mest bruger `tag_rating`.

## 6. Evaluering

Confusion matrix for XGBoost:

| | Gættede nej | Gættede ja |
|---|---|---|
| **Svarede nej** | 7 | 2 |
| **Svarede ja** | 0 | 6 |

Modellen fandt alle 6 quizzer, personerne kunne lide, og sagde forkert ja 2 gange.

![Confusion matrix, antal splits og forudsigelse af en ny quiz](billeder/ml-evaluering.png)

Her tælles, hvor **mange gange** hver feature bruges til at dele. Rækkefølgen er en anden end ovenfor, fordi en feature kan bruges ofte uden at forbedre meget. f0 = `price_dkk`, f1 = `tag_match`, f2 = `tag_rating`, f3 = `priority_match`, f4–f7 = mandag, torsdag, tirsdag og onsdag.

Til sidst forudsiger modellen en ny quiz (gratis, tirsdag, kendte tags): 1, altså at personen vil kunne lide den.

## 7. Konklusion

Både decision tree og XGBoost rammer 87 % (13 af 15). Tallet er sandsynligvis for pænt:

- De samme personer er med i både træning og test.
- Alle har ratet de samme 5 quizzer, så `tag_rating` afslører delvist, hvilken quiz der er gemt væk. Derfor svarer træet oftest ja, når ratingen af lignende quizzer er **lav**.
- Resultatet var det samme uden `priority_match`, så jeg kan ikke vise en effekt af den.

En bedre model kræver flere personer og flere forskellige quizzer.
