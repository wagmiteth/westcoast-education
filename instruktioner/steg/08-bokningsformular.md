# Läs kundens uppgifter

Gör en punkt i taget. Skriv JavaScript själv. HTML och CSS är förberedda. [HTML-karta och engelska kodtermer](../HTML-KARTA.md).

1. Hitta vald kurs och kontrollera demoinloggningen på `bokning.html`. Vid saknat eller felaktigt kurs-id: visa ett message och lämna form avstängd. Vid saknad inloggning: gå till kontosidan med samma kurs-id.
2. Visa kursen i `#booking-course-title`, datum i `#booking-course-date` och pris i `#booking-course-price`.
3. Hitta den färdiga form `#booking-form`. Dess fieldset `#booking-fields` grupperar alla inputs. Sätt fieldsets `disabled`-property till `false` först efter kontrollerna i punkt 1.
4. Select `#booking-study-mode` har redan options för Klassrum och Distans. Sätt `disabled` till `false` på `#booking-classroom-option` och/eller `#booking-remote-option` bara om kursen erbjuder studieformen. Otillåtna options ska vara avstängda.
5. Koppla en event listener till forms `submit`-event och stoppa default behavior för submit med `preventDefault()`.
6. Läs input-värden med `value` och kontrollera dem. Visa fel i `#booking-message`. HTML har redan labels, `required` och rätt input-types.

| Input eller select | Id |
| --- | --- |
| Kundnamn | `#booking-name` |
| Faktureringsadress | `#booking-address` |
| E-post | `#booking-email` |
| Mobilnummer | `#booking-phone` |
| Studieform | `#booking-study-mode` |

Du skriver JavaScript för att läsa och kontrollera värdena. Själva form är färdig.

## Färdiga övningsvärden

Alla uppgifter nedan är påhittade. Kopiera de värden du behöver. Skriv själv JavaScript-strukturen som använder dem. Det här är övningsdata, inga extra G-krav.

### Input values att kopiera

| Uppgift | Kund 1 | Kund 2 |
| --- | --- | --- |
| `id` | `101` | `102` |
| `namn` | `Alex Andersson` | `Kim Svensson` |
| `faktureringsadress` | `Exempelgatan 1, 123 45 Exempelstad` | `Testvägen 2, 123 45 Exempelstad` |
| `e-post` | `alex@example.com` | `kim@example.com` |
| `mobilnummer` | `0700000000` | `0700000001` |

### Kursval och tillgängliga studieformer

| Kurs-id | Titel | Tillåtna val |
| --- | --- | --- |
| `1` | `JavaScript från grunden` | `Klassrum eller Distans` |
| `2` | `UX-design i praktiken` | `Distans` |
| `3` | `Databaser med SQL` | `Klassrum` |

Knapp och feltexter:
```text
Bekräfta bokning
Fyll i alla obligatoriska fält.
Ange en giltig e-postadress.
Välj en studieform som kursen erbjuder.
```

Testa först Alex på JavaScript med Distans. Prova sedan att lämna namnet tomt och skriva `alex` som e-post. Form ska stoppa det.

## Klar när

- [ ] Felaktiga uppgifter stoppas. Enter fungerar. Du kan läsa alla fält och den valda kursen.

Markera steget i huvudfilen först när kontrollen fungerar.
