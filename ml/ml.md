# Machine Learning: kan brugeren lide pubquizzen?

Afleveringen er Word-dokumentet [ml/aflevering/ml.docx](aflevering/ml.docx). Koden er notebooken [ml/quiz_recommendation.ipynb](quiz_recommendation.ipynb), som følger `XGBoost_Bank.ipynb` fra lektion 9. Webserveren ligger i [ml/api/](api/).

## Kort fortalt

Modellen gætter, om en bruger vil give en quiz 4 eller 5 (`likes_quiz`) ud fra brugerens andre ratings. Data er `ratings.csv` (først 15 personer × 5 quizzer, senere 35 personer og 164 ratings) og quizzerne fra appen.

Features: `tag_match`, `tag_rating`, `price_dkk`, `day` (4 kolonner) og `quiz_avg_rating`, i alt 8 kolonner. `quiz_avg_rating` er quizzens gennemsnitsrating hos de andre og regnes kun af træningsrækkerne, ellers kan modellen læse svaret ud af tallet (datalæk).

| Rigtige gæt (træ / XGBoost) | 15 personer | 35 personer |
|---|---|---|
| Testrækker (20 % af rækkerne) | 87 % / 87 % | 76 % / 76 % |
| Altid det hyppigste svar i testrækkerne | 60 % (nej) | 55 % (nej) |
| Hele personer holdt ude, 30 gentagelser | 80 % / 84 % | 64 % / 61 % |
| Altid det hyppigste svar i alle ratings | 55 % (ja) | 54 % (nej) |

For svaret ja (35 personer) giver confusion matrixen 10 rigtige ja, 3 falske ja, 5 oversete ja og 15 rigtige nej. Det giver precision 10/13 = 0,77, recall 10/15 = 0,67 og F1 20/28 = 0,71. Træet og XGBoost har samme rapport.

Suggest skal foreslå en quiz, personen ikke har været til. Testen efterligner det: testpersonen er holdt helt ude, og features regnes af personens andre ratings, så personens egen rating bruges kun som facit. Testen er skrevet til projektet og er ikke en del af metoden fra lektion 9. Tre metoder vælger hver én quiz pr. testperson. En tilfældig quiz bruger ingen oplysninger, højeste quizgennemsnit bruger kun `quiz_avg_rating`, og XGBoost bruger alle 8 kolonner.

| Suggests topvalg: testpersoner, der kunne lide den valgte quiz | 15 personer | 35 personer |
|---|---|---|
| Tilfældig quiz | 56 % | 44 % |
| Quizzen med det højeste gennemsnit | 97 % | 59 % |
| XGBoosts topvalg | 94 % | 52 % |


Modellen slår en tilfældig quiz, men ikke at vælge quizzen med det højeste gennemsnit, fordi quizzens gennemsnit er det, den bruger mest, og hver person kun har ratet 4,7 quizzer i gennemsnit.

Med 35 personer er 64 % / 61 % det ærlige tal for en ny bruger. Modellen er bedre end at gætte det samme hver gang, men målet på 80 % er ikke nået, og dens topvalg er ikke bedre end blot at vælge den mest populære quiz. Tallene med 15 personer tæller ikke, fordi alle ratede de samme 5 quizzer. Det, der mangler, er flere brugere.

## Modellen i appen

`ml/api/main.py` (FastAPI) kører på Google Cloud Run og har `POST /predict`. Appen (`suggestionService.js`) sender features for hver quiz, brugeren ikke har prøvet, og falder tilbage til den gamle regel ved fejl.

Genoptræning: når en bruger gemmer en log med en quiz, kalder appen `POST /retrain` med sit Firebase-login-token. Serveren henter alle ratings fra Firestore (`ratings`), lægger dem sammen med `ratings.csv` (ikke længere `users.csv`), træner med samme kode og opdeling (`model_training.py`) og beholder kun den nye model, hvis den slår at gætte det hyppigste svar på de samme testrækker. Modellen gemmes i Firestore (`models/suggest`), der trænes højst én gang pr. 20 sekunder, og `GET /model` viser antal rækker, accuracy og seneste genoptræning.
