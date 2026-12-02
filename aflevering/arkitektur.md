# Arkitektur — Pubquiz Factory

> Udkast lavet af Claude ud fra den fabrik, der kører i dag (2026-12-02). Gå det igennem, og ret ord og pile, så det passer med din egen forklaring.

## 1. Overblik: hvem taler med hvem

```mermaid
flowchart LR
  admin(["👤 Admin (Simon)"])

  subgraph GH["GitHub (i skyen)"]
    board["Board + issues<br/>labels = tilstande"]
    actions["GitHub Actions<br/>factory-board.yml<br/>runner.yml<br/>validate.yml"]
    pr["Pull request<br/>branch issue-N"]
    main[("main<br/>quizzes.json<br/>tags.json")]
  end

  subgraph PC["Min PC (Docker, kun 127.0.0.1)"]
    samtale["n8n: Samtale<br/>hvert minut"]
    refine["n8n: Refine<br/>AI-trinnet"]
    ollama["Ollama<br/>embeddings"]
    neo[("Neo4j<br/>vektorsøgning")]
  end

  gemini["Gemini<br/>udkast + plan"]
  agent["Claude Code<br/>coding-agent"]

  admin -- "1 opretter kort,<br/>kommenterer, trækker" --> board
  samtale -- "2 spørger board<br/>(GraphQL)" --> board
  samtale -- "3 ny opgave<br/>eller svar" --> refine
  refine <--> gemini
  refine <--> ollama
  refine <--> neo
  refine -- "4 plan eller spørgsmål<br/>som kommentar" --> board
  board -- "5 træk til Approved" --> actions
  samtale -- "6 start runneren<br/>(workflow_dispatch)" --> actions
  actions -- "7 kører" --> agent
  agent -- "8 opretter" --> pr
  actions -- "9 validering +<br/>tjek mod planen" --> pr
  pr -- "10a præcis planen → merge" --> main
  pr -. "10b afviger → Your QA" .-> admin
```

| Trin | Hvad sker der | Fil / node |
|---|---|---|
| 1 | Admin opretter et kort i Ideas, svarer med kommentarer og trækker kort på boardet | GitHub Projects, feltet `Factory` |
| 2 | Samtale henter åbne issues, labels, feltet og de seneste 10 kommentarer | `SamtaleWorkflow1.json`: "Hent åbne issues" |
| 3 | Samtales regler afgør: planlæg, svar til agenten eller byg | Code-node "Hvad har admin gjort?" + Switch |
| 4 | Refine laver udkast (Gemini lite) → finder lignende quizzer (Ollama + Neo4j) → endelig plan (Gemini) → kommentar | `Rf3nQzPl4nWrk001.json` |
| 5 | Træk fra Ready for approval til Approved sætter labelen `Approved` | `.github/workflows/factory-board.yml` |
| 6 | Samtale starter runneren for det ældste godkendte kort, når intet er i Building | Samtale: "Start runneren" |
| 7–8 | Agenten bygger planen på branchen `issue-N` og opretter PR'en | `.github/workflows/runner.yml`: job `agent`, `factory/agent/` |
| 9 | Runneren kører valideringen fra `main` og sammenligner PR'en med planen | job `resultat`, `scripts/check-pr-matches-plan.js` |
| 10 | Præcis planen + grøn validering → merge og Done. Afviger → Your QA (træk til Done = merge) | job `resultat`, `factory-board.yml` |

**Hvorfor n8n spørger GitHub (polling) i stedet for at GitHub kalder n8n:** n8n kører på min PC og kan ikke nås fra internettet. Så kommer der heller ingen kald udefra ind til n8n.

## 2. Tilstande på boardet (projektets 9)

```mermaid
stateDiagram-v2
  state "Ready for approval" as Ready
  state "Waiting for you" as Waiting
  state "Your QA" as QA

  [*] --> Ideas: admin opretter kort
  Ideas --> Refining: Samtale
  Refining --> Ready: plan klar
  Refining --> Waiting: Refine spørger
  Refining --> Stuck: fejl (fx Gemini)
  Waiting --> Refining: admin svarer Refine
  Ready --> Refining: admin retter
  Stuck --> Refining: admin kommenterer
  Ready --> Approved: admin trækker
  Approved --> Building: Samtale (én ad gangen)
  Building --> Waiting: agenten spørger
  Waiting --> Approved: admin svarer agenten
  Building --> Done: PR = planen + grøn validering
  Building --> QA: PR afviger fra planen
  Building --> Stuck: fejl, rød validering eller over 30 min
  QA --> Done: admin trækker (merge)
  Done --> [*]
```

- **Labels er sandheden, boardet er et spejl.** Et forkert træk hopper tilbage.
- **Kun admin godkender** (træk til Approved). AI'en giver råd, den godkender aldrig.
- **Waiting for you** bruges af både Refine og agenten. Samtale ser på den seneste kommentar fra fabrikken for at vide, hvem der spurgte.

## 3. Hvor jeg har kontrollen

```mermaid
flowchart LR
  A["Min besked<br/>(kort)"] --> B{"Jeg læser<br/>planen"}
  B -- "ret" --> A
  B -- "træk til Approved" --> C["Agenten bygger"]
  C --> D{"PR = planen?<br/>validering grøn?"}
  D -- "ja" --> E["Merge"]
  D -- "nej" --> F{"Jeg ser<br/>afvigelsen"}
  F -- "træk til Done" --> E
  F -- "luk PR'en" --> A
```

- Min review sker på **planen**. Fabrikken beviser bagefter, at PR'en er præcis det, jeg godkendte.
- Valideringen og sammenligningen køres fra `main`, så agenten ikke kan ændre dem.
- Rører en PR `.github/` eller `scripts/`, får den labelen **Flagged**.
