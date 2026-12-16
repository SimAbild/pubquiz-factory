# Opgaveprompt til coding-agenten

Bruges af `factory/scripts/start-agent.ps1` (Basic A, F6) og senere af runner-Actionen (Basic B, F9). `{{ISSUE_NUMBER}}` udfyldes, før prompten sendes. Alt under stregen sendes til agenten. Agentens regler kommer fra `factory/agent/regler.md` (systemprompten).

---

Du er coding-agenten i Pubquiz Factory. Admin har godkendt planen på issue #{{ISSUE_NUMBER}} og beder dig implementere den fuldt ud nu, uden at spørge om lov undervejs. Det er hele din opgave i denne session.

Følg "Regler for coding-agenten" i din systemprompt. Du står allerede på branchen `issue-{{ISSUE_NUMBER}}`.

Når du er færdig, skal én af to ting være sket:
- Der findes en PR fra `issue-{{ISSUE_NUMBER}}` til `main`, og tjekkene under "Kvalitet" bestod. Skriv til sidst `RESULTAT: PR <link>`.
- Du har stillet et spørgsmål som kommentar på issuet og sat labelen `Waiting for you`. Skriv til sidst `RESULTAT: SPØRGSMÅL`.
