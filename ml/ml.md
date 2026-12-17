# Machine Learning: kan brugeren lide pubquizzen?

Afleveringen er Word-dokumentet [ml/aflevering/ml-rettet.docx](aflevering/ml-rettet.docx). Koden er notebooken [ml/quiz_recommendation.ipynb](quiz_recommendation.ipynb), som følger `XGBoost_Bank.ipynb` fra lektion 9. Webserveren ligger i [ml/api/](api/).

## Kort fortalt

Modellen gætter, om en bruger vil give en quiz 4 eller 5 (`likes_quiz`) ud fra brugerens andre ratings. Data er `ratings.csv` (første 15 personer × 5 quizzer, senere 35 personer og 164 ratings), `users.csv` og quizzerne fra appen.

Features: `tag_match`, `tag_rating`, `has_wanted_tag`, `price_dkk`, `day` og `quiz_avg_rating`. Den sidste er quizzens gennemsnitsrating hos de andre og regnes først efter delingen og kun af træningsrækkerne, ellers læser modellen svaret ud af tallet (datalæk).

| Rigtige gæt på testrækkerne | 15 personer | 35 personer |
|---|---|---|
| Testrækker | 15 | 33 |
| Decision tree | 87 % | 76 % |
| XGBoost | 87 % | 70 % |
| Gæt altid det hyppigste | 60 % | 55 % |

| Kontrol: hele personer holdt ude (30 gentagelser) | 15 personer | 35 personer |
|---|---|---|
| Decision tree | 80 % | 63 % |
| XGBoost | 84 % | 62 % |
| Gæt altid det hyppigste | 55 % | 54 % |

Uden `quiz_avg_rating` var kontrol-tallene 57 % (træ) og 55 % (XGBoost) med 35 personer. Modellen er bedre end at gætte, men ikke god nok til anbefalinger (mål: mindst 80 %). Flere og mere forskellige data er det, der mangler.

## Modellen i appen

`ml/api/train_model.py` træner XGBoost med samme data og opdeling som notebooken og gemmer `model.joblib`. `ml/api/main.py` (FastAPI) har `POST /predict` og kører på Google Cloud Run. Appen (`suggestionService.js`) sender de seks features for hver quiz, brugeren ikke har prøvet, og falder tilbage til den gamle regel ved fejl. Mangler `quiz_avg_rating`, bruger serveren gennemsnittet fra træningsdata.
