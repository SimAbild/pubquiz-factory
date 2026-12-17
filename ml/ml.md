# Machine Learning: kan brugeren lide pubquizzen?

Afleveringen er Word-dokumentet [ml/aflevering/ml.docx](aflevering/ml.docx). Koden er notebooken [ml/quiz_recommendation.ipynb](quiz_recommendation.ipynb), som følger `XGBoost_Bank.ipynb` fra lektion 9. Webserveren ligger i [ml/api/](api/).

## Kort fortalt

Modellen gætter, om en bruger vil give en quiz 4 eller 5 (`likes_quiz`) ud fra brugerens andre ratings. Data er `ratings.csv` (første 15 personer × 5 quizzer, senere 35 personer og 164 ratings), `users.csv` og quizzerne fra appen.

Features: `tag_match`, `tag_rating`, `has_wanted_tag`, `price_dkk`, `day` og `quiz_avg_rating`. Den sidste er quizzens gennemsnitsrating hos de andre og regnes først efter delingen og kun af træningsrækkerne, ellers læser modellen svaret ud af tallet (datalæk).

| Rigtige gæt på testrækkerne (træ / XGBoost) | 15 personer | 35 personer |
|---|---|---|
| Testrækker | 15 | 33 |
| Uden `quiz_avg_rating` | 87 % / 87 % | 58 % / 64 % |
| Med `quiz_avg_rating` (regnet efter delingen) | 87 % / 87 % | 76 % / 70 % |
| Datalæk (gennemsnittet regnet før delingen, forkert) | 93 % / 100 % | 88 % / 91 % |
| Altid det hyppigste svar i testrækkerne | 60 % (nej) | 55 % (nej) |

| Kontrol: hele personer holdt ude, 30 gentagelser (træ / XGBoost) | 15 personer | 35 personer |
|---|---|---|
| Uden `quiz_avg_rating` | 84 % / 83 % | 57 % / 55 % |
| Med `quiz_avg_rating` | 80 % / 84 % | 63 % / 62 % |
| Altid det hyppigste svar i alle ratings | 55 % (ja) | 54 % (nej) |

Med 35 personer er 63 % / 62 % det ærlige tal for en ny bruger. Modellen er bedre end at gætte det samme hver gang, men ikke god nok til anbefalinger (mål: mindst 80 %). Tallene med 15 personer når målet, men tæller ikke, fordi alle ratede de samme 5 quizzer. Med 15 personer hjælper `quiz_avg_rating` ikke, sandsynligvis fordi dag og pris allerede afslører, hvilken af de 5 quizzer det er. Flere og mere forskellige data er det, der mangler.

## Modellen i appen

`ml/api/train_model.py` træner XGBoost med samme data og opdeling som notebooken og gemmer `model.joblib`. `ml/api/main.py` (FastAPI) har `POST /predict` og kører på Google Cloud Run. Appen (`suggestionService.js`) sender de seks features for hver quiz, brugeren ikke har prøvet, og falder tilbage til den gamle regel ved fejl. Mangler `quiz_avg_rating`, bruger serveren gennemsnittet fra træningsdata.

Genoptræning: når en bruger gemmer en log med en quiz, kalder appen `POST /retrain` med sit Firebase-login-token. Serveren henter alle ratings fra Firestore (`ratings`), lægger dem sammen med `ratings.csv` og `users.csv`, træner med samme kode og opdeling (`model_training.py`) og beholder kun den nye model, hvis den slår at gætte det hyppigste svar på de samme testrækker. Modellen gemmes i Firestore (`models/suggest`), der trænes højst én gang pr. 20 sekunder, og `GET /model` viser antal rækker, accuracy og seneste genoptræning.
