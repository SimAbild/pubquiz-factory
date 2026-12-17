# Machine Learning: kan brugeren lide pubquizzen?

Afleveringen er Word-dokumentet [ml/aflevering/ml.docx](aflevering/ml.docx). Koden er notebooken [ml/quiz_recommendation.ipynb](quiz_recommendation.ipynb), som følger `XGBoost_Bank.ipynb` fra lektion 9. Webserveren ligger i [ml/api/](api/).

## Kort fortalt

Modellen gætter, om en bruger vil give en quiz 4 eller 5 (`likes_quiz`) ud fra brugerens andre ratings. Data er `ratings.csv` (først 15 personer × 5 quizzer, senere 35 personer og 164 ratings) og quizzerne fra appen.

Features: `tag_match`, `tag_rating`, `price_dkk`, `day` (4 kolonner) og `quiz_avg_rating`, i alt 8 kolonner. `quiz_avg_rating` er quizzens gennemsnitsrating hos de andre og regnes først efter delingen og kun af træningsrækkerne, ellers læser modellen svaret ud af tallet (datalæk).

| Rigtige gæt på testrækkerne (træ / XGBoost) | 15 personer | 35 personer |
|---|---|---|
| Testrækker | 15 | 33 |
| Uden `quiz_avg_rating` | 87 % / 87 % | 58 % / 64 % |
| Med `quiz_avg_rating` (regnet efter delingen) | 87 % / 87 % | 76 % / 76 % |
| Datalæk (gennemsnittet regnet før delingen, forkert) | 93 % / 93 % | 88 % / 91 % |
| Altid det hyppigste svar i testrækkerne | 60 % (nej) | 55 % (nej) |

| Kontrol: hele personer holdt ude, 30 gentagelser (træ / XGBoost) | 15 personer | 35 personer |
|---|---|---|
| Uden `quiz_avg_rating` | 84 % / 83 % | 57 % / 54 % |
| Med `quiz_avg_rating` | 80 % / 84 % | 64 % / 61 % |
| Altid det hyppigste svar i alle ratings | 55 % (ja) | 54 % (nej) |

**Feature-test:** 11 andre features, der kan laves af dataene (fx `user_mean_other`, `liked_tag_share`, `has_deal`, og spørgeskemaets `has_wanted_tag`), er testet én ad gangen med hele personer holdt ude. Reglen, sat før testen, var mindst +2 procentpoint på både træ og XGBoost. Ingen bestod, og `has_wanted_tag` er fjernet, fordi appen ikke kender svaret.

| Suggests topvalg: testpersoner, der kunne lide den valgte quiz | 15 personer | 35 personer |
|---|---|---|
| Tilfældig quiz | 56 % | 44 % |
| Quizzen med det højeste gennemsnit | 97 % | 59 % |
| XGBoosts topvalg | 94 % | 52 % |

Med 35 personer er 64 % / 61 % det ærlige tal for en ny bruger. Modellen er bedre end at gætte det samme hver gang, men målet på 80 % er ikke nået, og dens topvalg er ikke bedre end blot at vælge den mest populære quiz. Tallene med 15 personer tæller ikke, fordi alle ratede de samme 5 quizzer. Det, der mangler, er flere brugere.

## Modellen i appen

`ml/api/main.py` (FastAPI) kører på Google Cloud Run og har `POST /predict`. Appen (`suggestionService.js`) sender features for hver quiz, brugeren ikke har prøvet, og falder tilbage til den gamle regel ved fejl.

Genoptræning: når en bruger gemmer en log med en quiz, kalder appen `POST /retrain` med sit Firebase-login-token. Serveren henter alle ratings fra Firestore (`ratings`), lægger dem sammen med `ratings.csv` (ikke længere `users.csv`), træner med samme kode og opdeling (`model_training.py`) og beholder kun den nye model, hvis den slår at gætte det hyppigste svar på de samme testrækker. Modellen gemmes i Firestore (`models/suggest`), der trænes højst én gang pr. 20 sekunder, og `GET /model` viser antal rækker, accuracy og seneste genoptræning.
