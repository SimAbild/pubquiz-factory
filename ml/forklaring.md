# Min øvefil: Machine Learning forklaret

Kun til mig selv. Samme rækkefølge som `ml.md`, med matematikken bag.

---

## 1. Problemet

Appen skal kunne foreslå en quiz, jeg **ikke har prøvet**. Modellen skal gætte ét svar:

```
Vil personen give quizzen 4 eller 5 stjerner?   ja / nej
```

Et ja/nej-gæt hedder **klassifikation**.

---

## 2. Datasættet

| | Først | Nu |
|---|---|---|
| Personer | 15 | 33 |
| Ratings | 75 | 154 |
| Hvad ratede folk? | alle de samme 5 quizzer | kun dem, de selv har været til |

```
15 gamle personer × 5 quizzer   =  75 ratings
18 nye personer                 =  79 ratings
                                  ───
                                  154 ratings
```

19 nye svarede. Ét svar havde ingen quizzer fra appen og kunne ikke bruges.

---

## 3. Fra ratings til tabel

### 3.1 Én rating bliver til én række

Vi **lader som om**, personen aldrig har været til quizzen. Vi holder en hånd over de stjerner og prøver at gætte dem ud fra personens andre quizzer.

```
P1:  Grisse 3 | Léanowski 5 | Proud Mary ✋ | Farfars 3 | Cucaracha 1
```

### 3.2 `tag_match`: har jeg set mærkaterne før?

Proud Mary har tags **Free, Prize, Book online**. P1 har mødt alle tre på de andre quizzer.

```
tag_match = kendte tags / quizzens tags = 3 / 3 = 1,0   (100 %)
```

Grisse Quizzen har 4 tags, og P1 har kun mødt 3:

```
tag_match = 3 / 4 = 0,75   (75 %)
```

### 3.3 `tag_rating`: hvad gav jeg dem, der ligner?

En quiz **ligner**, hvis den har mindst ét tag til fælles. Alle fire andre ligner Proud Mary.

```
tag_rating = (3 + 5 + 3 + 1) / 4 = 12 / 4 = 3,0
```

Har man ingen lignende quizzer, står der 0.

### 3.4 De sidste kolonner

| Kolonne | Betyder | P1 + Proud Mary |
|---|---|---|
| `priority_match` | har quizzen det, jeg går efter (pris, præmie, tilbud)? | 1 (P1 går efter præmie) |
| `price_dkk` | pris | 0 |
| `day` | ugedag | Thursday |
| `likes_quiz` | **facit**: gav jeg 4 eller 5? | 1 (P1 gav 4) |

### 3.5 Dage laves om til 0/1 (`get_dummies`)

En model kan kun regne med tal, så `day` bliver til fire kolonner:

```
day = Thursday   →   Monday 0 | Tuesday 0 | Wednesday 0 | Thursday 1
```

### 3.6 Del i træning og test

```
                 Først              Nu
i alt            75 rækker          154 rækker
træning (80 %)   60                 123
test (20 %)      15                  31
```

- **Træning:** modellen ser både kolonner og facit og lærer af dem.
- **Test:** modellen ser kun kolonnerne og gætter. Bagefter tjekker vi facit.
- `random_state=42` betyder, at rækkerne blandes på samme måde hver gang.

Test er som en eksamen med nye opgaver. Fik modellen de samme opgaver, den øvede sig på, kunne den bare huske svarene.

---

## 4. Decision tree

Træet er en række ja/nej-spørgsmål. I bunden står en **boks**, og træet gætter det, der er flest af i boksen.

### 4.1 Det første spørgsmål

```
15 personer:   Rating af lignende højst 3,4?
33 personer:   Kendte tags højst 71 %?
```

**Hvor kommer 71 % fra?** `tag_match` har kun værdier som 0, 33, 50, 67, 75 og 100 %. Træet klipper midt mellem to af dem:

```
(67 + 75) / 2 = 71
```

### 4.2 Hvordan vælger træet spørgsmålet? (`gini`)

`gini` måler, hvor **blandet** en boks er.

```
gini = 1 - (andel nej)² - (andel ja)²

  0,0   alle er enige         (bedst)
  0,5   halvt ja, halvt nej   (værst)
```

Træet prøver alle spørgsmål og vælger det, der gør boksene mindst blandede.

**33 personer, før spørgsmålet:** 123 rækker, 66 nej og 57 ja.

```
1 - (66/123)² - (57/123)²  =  1 - 0,288 - 0,215  =  0,497
```

**Efter "kendte tags højst 71 %?":**

```
JA-boksen:    43 rækker, 30 nej, 13 ja   gini 0,422
NEJ-boksen:   80 rækker, 36 nej, 44 ja   gini 0,495

vægtet:  (43 × 0,422 + 80 × 0,495) / 123  =  0,469
gevinst:  0,497 - 0,469  =  0,028
```

**Sammenligning:**

| | Før spørgsmålet | Efter | Gevinst |
|---|---|---|---|
| 15 personer | 0,486 | 0,319 | **0,167** |
| 33 personer | 0,497 | 0,469 | **0,028** |

Med 15 personer delte det første spørgsmål langt bedre. Med 33 er der ikke noget enkelt spørgsmål, der skiller ja og nej ret godt.

### 4.3 Grænser for træet

- `max_depth=4`: højst 4 spørgsmål i træk.
- `min_samples_split=10`: en boks med under 10 rækker deles ikke mere.

Uden grænser kunne træet lave en boks til næsten hver række og bare huske facit. Det hedder **overfitting**.

### 4.4 Ét gæt fra top til bund (33 personer)

En person kender 50 % af tags og har 3,0 i rating af lignende. Quizzen ligger om mandagen.

```
Kendte tags højst 71 %?          50 %    JA
Rating af lignende højst 2,4?    3,0     NEJ
Ikke tirsdag?                    mandag  JA
Ikke onsdag?                     mandag  JA
Boks: 5 nej, 0 ja                        GÆT: NEJ
```

"Ja" og "nej" ned ad vejen viser kun retningen. Kun tallene i boksen afgør gættet.

---

## 5. XGBoost

XGBoost er **100 små træer efter hinanden**. Hvert træ lægger et lille tal til eller trækker et fra. Træet prøver at rette det, de forrige tog fejl i.

```
træ 1:  +/- lille tal
træ 2:  retter lidt
 ...
træ 100
──────────
sum  →  sandsynlighed for "ja"  →  over 50 % = ja
```

**En rigtig testrække (33 personer):**

| Antal træer brugt | Sum | Sandsynlighed for ja | Gæt |
|---|---|---|---|
| 1 | -0,03 | 49 % | nej |
| 3 | 0,16 | 54 % | ja |
| 10 | 0,28 | 57 % | ja |
| 100 | -0,46 | 39 % | **nej** |

Facit var **ja**, så her tog modellen fejl.

Summen laves om til procent med denne formel:

```
sandsynlighed = 1 / (1 + e^(-sum))        sum 0 = 50 %
```

- `n_estimators=100`: antal træer.
- `learning_rate=0.1`: hvert træ må kun rette lidt.
- `max_depth=4`: hvert træ har højst 4 spørgsmål i træk.

**Forskellen:** ét træ kan tegnes og forklares. 100 træer er ofte bedre, men kan ikke følges i hånden.

---

## 6. Evaluering

### 6.1 Accuracy: hvor mange gæt var rigtige?

| | 15 personer | 33 personer |
|---|---|---|
| Decision tree | 13 / 15 = 87 % | 23 / 31 = 74 % |
| XGBoost | 13 / 15 = 87 % | 23 / 31 = 74 % |
| Gæt altid det hyppigste svar | 9 / 15 = 60 % | 18 / 31 = 58 % |

Den sidste række er nulpunktet: så meget får man uden at vide noget.

### 6.2 Confusion matrix: hvilke fejl?

```
                  Gættede nej    Gættede ja
Svarede nej       rigtig         forkert ja
Svarede ja        overset        rigtig
```

| | Rigtig nej | Forkert ja | Overset | Rigtig ja |
|---|---|---|---|---|
| Tree, 15 | 8 | 1 | 1 | 5 |
| XGBoost, 15 | 7 | 2 | 0 | 6 |
| Tree, 33 | 13 | 5 | 3 | 10 |
| XGBoost, 33 | 16 | 2 | 6 | 7 |

Med 33 personer får begge 23 rigtige, men de fejler forskelligt: XGBoost er forsigtig og overser mange. Træet siger oftere ja.

### 6.3 Precision og recall (for "ja")

```
precision = når modellen siger ja, hvor tit passer det?
recall    = af dem, der faktisk var ja, hvor mange fandt den?
```

XGBoost, 33 personer:

```
precision = 7 / (7 + 2) = 7 / 9  = 78 %
recall    = 7 / (7 + 6) = 7 / 13 = 54 %
```

`f1-score` er én samlet karakter for de to:

```
f1 = 2 × precision × recall / (precision + recall) = 0,64
```

`support` er bare antallet af rækker med det svar.

| "ja" | Precision | Recall | f1 |
|---|---|---|---|
| Tree, 15 | 0,83 | 0,83 | 0,83 |
| Tree, 33 | 0,67 | 0,77 | 0,71 |
| XGBoost, 15 | 0,75 | 1,00 | 0,86 |
| XGBoost, 33 | 0,78 | 0,54 | 0,64 |

Til appen er **precision** vigtigst: foreslår den en quiz, skal man helst kunne lide den.

### 6.4 Feature importance: hvilke kolonner bruges?

For træet: læg gevinsten i `gini` sammen for alle de spørgsmål, der bruger kolonnen, og regn det om til andele af 100 %.

| Decision tree | 15 personer | 33 personer |
|---|---|---|
| `tag_rating` | 69 % | 39 % |
| `tag_match` | 8 % | 41 % |
| dage (alle fire) | 22 % | 16 % |
| `priority_match` | 1 % | 4 % |
| `price_dkk` | 0 % | 0 % |

| XGBoost | 15 personer | 33 personer |
|---|---|---|
| `tag_match` | 32 % | 17 % |
| `tag_rating` | 27 % | 16 % |
| `price_dkk` | 23 % | 11 % |
| `priority_match` | 4 % | 14 % |
| dage (alle fire) | 15 % | 42 % |

Der er to måder at tælle på i notebooken:

- **gain** (søjlerne): hvor meget kolonnen forbedrer modellen.
- **antal splits** (`plot_importance`): hvor mange gange kolonnen bruges i de 100 træer.

`f0` = pris, `f1` = `tag_match`, `f2` = `tag_rating`, `f3` = `priority_match`, `f4`–`f7` = mandag, torsdag, tirsdag, onsdag.

---

## 7. Konklusion

Begge modeller slår nulpunktet, men kun med 16 point (74 % mod 58 %). De er brugbare som en første version og ikke mere.

---

### Hvorfor faldt tallet?

Koden er den samme. Kun data er ændret.

```
Først:  alle har ratet de samme 5 quizzer
        hånden over én quiz → modellen kan delvist gætte, hvilken der mangler
        = en genvej

Nu:     folk har ratet forskellige quizzer
        genvejen virker dårligere
```

Det er en **tolkning**, ikke et bevis. Det, der taler for den: med 15 personer gættede træet oftest **nej**, når ratingen af lignende var **høj**. Det er det modsatte af, hvad man ville vente.

Forbehold:

- Testsættet er et andet, så 87 % og 74 % kan ikke sammenlignes en til en.
- 31 testrækker er lidt. Én række flytter tallet ca. 3 point.
- De samme personer er med i både træning og test.

---

## Øv dig

1. En quiz har 4 tags, og jeg har mødt 2. Hvad er `tag_match`?
2. Jeg har givet lignende quizzer 5, 4 og 3. Hvad er `tag_rating`?
3. En boks har 6 nej og 2 ja. Hvad gætter træet?
4. 20 testrækker, 15 rigtige. Hvad er accuracy?
5. Modellen sagde ja 10 gange, og 8 passede. Hvad er precision?

Facit: 1) 50 %  2) 4,0  3) nej  4) 75 %  5) 80 %
