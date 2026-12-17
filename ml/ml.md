# Machine Learning: kan brugeren lide pubquizzen?

Notebook: [ml/quiz_recommendation.ipynb](../ml/quiz_recommendation.ipynb) (følger `XGBoost_Bank.ipynb` fra lektion 9).

## 1. Problemet og de to datasæt

Pubquiz-appen skal kunne foreslå en quiz, brugeren ikke har prøvet. Modellen gætter, om brugeren vil give en quiz 4 eller 5 ud fra brugerens andre ratings.

Først indsamlede jeg data fra 15 personer, som alle ratede de samme 5 quizzer. Senere fik jeg 21 nye svar, hvor folk ratede de quizzer, de selv havde været til. Ét svar havde ingen quizzer fra appen, så datasættet voksede til 35 personer. Koden er den samme i begge kørsler.

| | 15 personer | 35 personer |
|---|---|---|
| Ratings | 75 | 164 |
| Trænings- og testrækker | 60 og 15 | 131 og 33 |
| Decision tree | 87 % (13 af 15) | 58 % (19 af 33) |
| XGBoost | 87 % (13 af 15) | 64 % (21 af 33) |
| Gæt altid det hyppigste svar | 60 % | 55 % |

**Fundet:** begge modeller rammer markant lavere med flere og mere varierede data. XGBoost (64 %) er kun lidt bedre end at gætte det hyppigste svar (55 %), og decision tree (58 %) er tæt på.

## 2. Datasættet

Hver person har ratet quizzer fra 1 til 5 og svaret på, hvad der trækker dem mest til en quiz. Quizzernes tags, pris og ugedag kommer fra appen.

![Data hentes og tjekkes for manglende værdier](billeder/ml-data.png)

Ingen kolonner har manglende værdier i nogen af de to datasæt.

## 3. Forberedelse af data

Hver rating bliver til én række. Quizzen gemmes væk, og personens andre quizzer er logbogen.

| Feature | Betydning |
|---|---|
| `tag_match` | Andel af quizzens tags, som personen har mødt før |
| `tag_rating` | Personens gennemsnitsrating af quizzer med samme tags |
| `has_wanted_tag` | Har quizzen det tag, personen ønsker? (pris → `Free`, præmie → `Prize`, tilbud → `Deal`) |
| `price_dkk`, `day` | Fra appen |

`day` laves om til 0/1-kolonner med `get_dummies`. Data deles 80/20 i træning og test.

## 4. Decision tree

Træet stiller ja/nej-spørgsmål og vælger i hver knude det spørgsmål, der giver de reneste grupper (lavest `gini`). Ja går til venstre, nej til højre.

**15 personer**

![Decision tree, 15 personer](billeder/ml-trae-15.png)

**35 personer**

![Decision tree, 35 personer](billeder/ml-trae-35.png)

| For svaret "ja" | 15 personer | 35 personer |
|---|---|---|
| Precision | 0,83 | 0,55 |
| Recall | 0,83 | 0,40 |
| f1-score | 0,83 | 0,46 |

| 15 personer | 35 personer |
|---|---|
| ![Importance, 15 personer](billeder/ml-importance-trae-15.png) | ![Importance, 35 personer](billeder/ml-importance-trae-35.png) |

**Fundet:** med 15 personer spurgte træet først til `tag_rating`, som stod for ca. 70 % af beslutningerne. Nu spørger det først til `tag_match`, og de to fylder ca. 40 % hver. Pris bruges ikke i nogen af træerne.

## 5. XGBoost

XGBoost bygger mange små træer efter hinanden, hvor hvert nyt træ retter fejlene fra de forrige.

| For svaret "ja" | 15 personer | 35 personer |
|---|---|---|
| Precision | 0,75 | 0,64 |
| Recall | 1,00 | 0,47 |
| f1-score | 0,86 | 0,54 |

| 15 personer | 35 personer |
|---|---|
| ![XGBoost gain, 15 personer](billeder/ml-importance-xgboost-15.png) | ![XGBoost gain, 35 personer](billeder/ml-importance-xgboost-35.png) |

**Fundet:** graferne viser, hvor meget hver feature forbedrer modellen. Med 15 personer lå vægten på `tag_match`, `tag_rating` og pris, mens den nu er spredt ud på flere features.

## 6. Evaluering

Confusion matrix for XGBoost:

| 15 personer | Gættede nej | Gættede ja |
|---|---|---|
| **Svarede nej** | 7 | 2 |
| **Svarede ja** | 0 | 6 |

| 35 personer | Gættede nej | Gættede ja |
|---|---|---|
| **Svarede nej** | 14 | 4 |
| **Svarede ja** | 8 | 7 |

**Fundet:** før fandt modellen alle 6 quizzer, personerne kunne lide. Nu finder den 7 af 15, så den er blevet mere forsigtig med at sige ja.

Her tælles, hvor mange gange hver feature bruges til at dele. f0 = `price_dkk`, f1 = `tag_match`, f2 = `tag_rating`, f3 = `has_wanted_tag`, f4–f7 = mandag, torsdag, tirsdag og onsdag.

| 15 personer | 35 personer |
|---|---|
| ![Forudsigelse og antal splits, 15 personer](billeder/ml-evaluering-15.png) | ![Forudsigelse og antal splits, 35 personer](billeder/ml-evaluering-35.png) |

I begge kørsler forudsiger modellen, at personen vil kunne lide en ny quiz (gratis, tirsdag, kendte tags).

## 7. Konklusion

XGBoost rammer 64 % mod 55 %, hvis man altid gætter det hyppigste svar, og decision tree 58 %. Modellen er kun lidt bedre end at gætte og er en første version af forslag i appen, ikke mere.

Jeg tror, at de 87 % var for pæne, fordi alle havde ratet de samme 5 quizzer, så modellen delvist kunne regne ud, hvilken quiz der var gemt væk. Med mere varierede svar virker den genvej dårligere. Testsættet er et andet end før, så procenterne kan ikke sammenlignes en til en. De samme personer er desuden med i både træning og test, og 33 testrækker er stadig få.
