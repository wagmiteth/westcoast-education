# Visa bokade kunder

Gör en punkt i taget. Skriv JavaScript själv. HTML och CSS är förberedda. [HTML-karta och engelska kodtermer](../HTML-KARTA.md).

1. Hitta select `#admin-course-select` på `admin.html`. Select är HTML-element där användaren väljer ett alternativ.
2. Skapa ett `option` per kurs med JavaScript. Använd kurs-id som `value` och kursens titel som synlig text. Behåll det första tomma alternativet som redan finns.
3. Koppla en event listener till selects `change`-event. Det körs när användaren byter alternativ. Läs vald kurs med `value` och jämför id med rätt data type.
4. Filtrera bokningarna på kurs-id och hitta motsvarande kunder.
5. Töm container `#attendee-list` inför varje ny visning. Den är en färdig `ul`. Skapa ett `li` per kund med JavaScript och visa namn och kontaktuppgifter med `textContent`.
6. Använd `#attendee-message` när inget är valt eller när kursen saknar bokningar.
7. Kontrollera både startdata och de bokningar du själv skapat.

Select, list-container och CSS finns redan. Dina dynamiska options och list items skapas av JavaScript.

## Färdiga övningsvärden

Alla uppgifter nedan är påhittade. Kopiera de värden du behöver. Skriv själv JavaScript-strukturen som använder dem. Det här är övningsdata, inga extra G-krav.

### Förväntade deltagare

| Kurs | Med bara startdata från steg 3 | Efter testbokningarna i steg 9 |
| --- | --- | --- |
| JavaScript från grunden | Alex Andersson | Alex Andersson och Robin Testsson |
| UX-design i praktiken | Kim Svensson | Kim Svensson och Sam Exempelsson |
| Databaser med SQL | Inga deltagare | Inga deltagare |

Kontaktvärden för startkunderna:

| Uppgift | Kund 1 | Kund 2 |
| --- | --- | --- |
| `id` | `101` | `102` |
| `namn` | `Alex Andersson` | `Kim Svensson` |
| `faktureringsadress` | `Exempelgatan 1, 123 45 Exempelstad` | `Testvägen 2, 123 45 Exempelstad` |
| `e-post` | `alex@example.com` | `kim@example.com` |
| `mobilnummer` | `0700000000` | `0700000001` |

Rubrik och tomt läge:
```text
Bokade deltagare
Inga kunder har bokat den här kursen ännu.
```

Testa också att boka HTML och CSS från grunden från steg 10. Använd `Jamie Demokund`, `jamie@example.com`, `0700000004` och `Demovägen 5, 123 45 Exempelstad`. Välj Klassrum. Jamie ska därefter visas under just den nya kursen.

## Klar när

- [ ] Kurs A visar bara sina kunder. Kurs B visar sina. En tom kurs orsakar inget fel.

Markera steget i huvudfilen först när kontrollen fungerar.
