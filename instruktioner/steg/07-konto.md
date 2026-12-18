# Simulera konto

Gör en punkt i taget. Skriv JavaScript själv. HTML och CSS är förberedda. [HTML-karta och engelska kodtermer](../HTML-KARTA.md).

1. Hitta de färdiga forms på `konto.html`: `#register-form` och `#login-form`. En form samlar inputs och en submit-button.
2. Koppla en event listener till varje forms `submit`-event och använd `preventDefault()` för att stoppa default behavior för submit.
3. Läs registreringens inputs `#register-name` och `#register-email` via deras `value`. Läs demoinloggningens input `#login-email` på samma sätt.
4. Simulera registrering genom att skapa en demokund eller inloggning genom att hitta en befintlig demokund. Spara inga lösenord.
5. Visa vald kurs i `#account-course` och resultat eller fel i `#account-message`.
6. Efter godkänd registrering eller inloggning: bevara kundens id och vald kurs över sidbytet. Sätt `href` på `#continue-booking-link` till bokningssidan med kurs-id och ändra dess `hidden`-property till `false`. Om ingen kurs är vald kan link i stället gå till kursöversikten.
7. Booking-sidan ska kontrollera demoinloggningen innan den aktiverar form. Ingen verklig autentisering behövs.

Alla labels, inputs och buttons finns redan. Båda forms har `required`, och e-post använder `type="email"` för webbläsarens grundkontroll.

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

Text vid form:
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

Testa med Alex och kurs 1 först. Om du använder query parameter `id`, ska kursvalet följa med från `konto.html?id=1` till `bokning.html?id=1`. Att logga in ska inte i sig skapa en bokning.

## Klar när

- [ ] Det finns ett begripligt kontoflöde. Läraren tillåter simulerad registrering, men booking form ska fortfarande byggas.

Markera steget i huvudfilen först när kontrollen fungerar.
