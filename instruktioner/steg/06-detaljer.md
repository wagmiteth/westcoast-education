# Visa en kurs i taget

Gör en punkt i taget. Skriv JavaScript själv. HTML och CSS är förberedda. [HTML-karta och engelska kodtermer](../HTML-KARTA.md).

1. Läs kursens id ur sidans URL på `kurs.html`. `id` efter frågetecknet är en query parameter, en uppgift i webbadressen.
2. Hitta rätt course object med `find()`. Id från URL är text, så jämför med rätt datatyp i din array.
3. Fyll de färdiga elements i tabellen nedan. Du behöver inte skapa själva detaljlayouten.
4. Visa `#course-details` genom att ändra dess `hidden`-property till `false` när en giltig kurs hittats.
5. Sätt `href` på `#book-course-link` till kontosidan med kursens id och visa link genom att ändra dess `hidden`-property till `false`.
6. Vid okänt eller saknat id: visa text i `#course-message` och låt details och booking-link förbli dolda.

| Element | Id | Innehåll eller property |
| --- | --- | --- |
| Heading | `#course-title` | Kursens titel via `textContent` |
| Image | `#course-image` | Bildsökväg via `src`, bildbeskrivning via `alt` |
| Text | `#course-number` | Kursnummer |
| Text | `#course-days` | Antal dagar |
| Text | `#course-price` | Pris |
| Text | `#course-date` | Datum |
| Text | `#course-study-mode` | Tillgänglig studieform eller båda |
| Container | `#course-details` | Visa först när kursen finns |
| Link | `#book-course-link` | Rätt `href` och synlighet |
| Message | `#course-message` | Text vid saknad kurs |

## Färdiga övningsvärden

Alla uppgifter nedan är påhittade. Kopiera de värden du behöver. Skriv själv JavaScript-strukturen som använder dem. Det här är övningsdata, inga extra G-krav.

### Värden att jämföra detaljsidan med

| Uppgift | Kurs 1 | Kurs 2 | Kurs 3 |
| --- | --- | --- | --- |
| `id` | `1` | `2` | `3` |
| `titel` | `JavaScript från grunden` | `UX-design i praktiken` | `Databaser med SQL` |
| `kursnummer` | `WCE-101` | `WCE-102` | `WCE-103` |
| `antal dagar` | `5` | `3` | `4` |
| `pris i kronor` | `7900` | `5900` | `6900` |
| `datum` | `2027-01-18` | `2027-02-01` | `2027-02-15` |
| `bildsökväg` | `images/javascript.svg` | `images/ux-design.svg` | `images/sql.svg` |
| `bildbeskrivning` | `Illustration av en dator med JavaScript` | `Illustration av ett gränssnitt för UX-design` | `Illustration av en databas` |
| `klassrum` | `true` | `false` | `true` |
| `distans` | `true` | `true` | `false` |
| `populär` | `true` | `true` | `false` |
| `aktuell` | `true` | `false` | `true` |

Knapptext:
```text
Boka kursen
```

Meddelande för saknad kurs:
```text
Kursen hittades inte. Välj en kurs i kursöversikten.
```

Om du använder query parameter `id`, prova `kurs.html?id=1`, `kurs.html?id=2`, `kurs.html?id=3`, `kurs.html?id=999` och `kurs.html` utan id. De två sista ska visa ett begripligt meddelande.

Exempel på nästa adress för kurs 1: `konto.html?id=1`.

## Klar när

- [ ] Prova varje kurs, omladdning och ett påhittat id. Alla obligatoriska uppgifter syns.

Markera steget i huvudfilen först när kontrollen fungerar.
