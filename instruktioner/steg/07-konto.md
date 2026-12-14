# Simulera konto

Gör en punkt i taget. Skriv JavaScript själv.

1. Bygg formulär för registrering och inloggning.
2. Använd påhittade uppgifter. Bygg en tydligt märkt demosimulering, inte verklig autentisering.
3. Låt en godkänd registrering eller demoinloggning ge en bekräftelse och ta användaren vidare till bokningen av den valda kursen.
4. Bevara vilken kurs användaren valt. Spara inte lösenord. Om någon öppnar bokningen utan demoinloggning ska den först gå via kontosidan. Testa även att kursvalet finns kvar efteråt.

## Färdiga övningsvärden

Alla uppgifter nedan är påhittade. Kopiera de värden du behöver. Skriv själv JavaScript-strukturen som använder dem. Det här är övningsdata, inga extra G-krav.

### Påhittade kontouppgifter

| Uppgift | Kund 1 | Kund 2 |
| --- | --- | --- |
| `id` | `101` | `102` |
| `namn` | `Alex Andersson` | `Kim Svensson` |
| `faktureringsadress` | `Exempelgatan 1, 123 45 Exempelstad` | `Testvägen 2, 123 45 Exempelstad` |
| `e-post` | `alex@example.com` | `kim@example.com` |
| `mobilnummer` | `0700000000` | `0700000001` |

Text vid formuläret:
```text
Det här är ett demokonto. Använd påhittade uppgifter. Inget lösenord behövs.
```

Knappar och bekräftelse:
```text
Skapa demokonto
Logga in
Du är nu inloggad i demon.
Fortsätt till bokning
```

Testa med Alex och kurs 1 först. Om du använder frågeparametern `id`, ska kursvalet följa med från `konto.html?id=1` till `bokning.html?id=1`. Att logga in ska inte i sig skapa en bokning.

## Klar när

- [ ] Det finns ett begripligt kontoflöde. Läraren tillåter simulerad registrering, men bokningsformuläret ska fortfarande byggas.

Markera steget i huvudfilen först när kontrollen fungerar.
