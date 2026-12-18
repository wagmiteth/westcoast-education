# Lägg till kurser

Gör en punkt i taget. Skriv JavaScript själv. HTML och CSS är förberedda. [HTML-karta och engelska kodtermer](../HTML-KARTA.md).

1. Hitta den färdiga form `#course-form` på `admin.html`. Koppla en event listener till `submit` och stoppa default behavior för submit med `preventDefault()`.
2. Läs inputs och select i tabellen nedan med `value`. Läs checkbox-värden med `checked`, som ger en boolean.
3. Kontrollera tomma värden, positiva heltal för dagar och pris minst noll. Input med `type="number"` ger ändå text via `value`, så omvandla till tal.
4. Skapa ett course object med unikt id och lägg till det i din course array. Använd samma property-namn som dina befintliga kurser.
5. Tolka select-värdet `both` som både Klassrum och Distans. De andra värdena är `Klassrum` och `Distans`.
6. Ge kursen standardbilden `images/html-css.svg` och bildbeskrivningen `Illustration av HTML och CSS`. HTML och CSS för form är färdiga, ingen bilduppladdning behövs.
7. Spara data om du använder lagring. Visa bekräftelse eller fel i `#admin-course-message`. Uppdatera även course select från steg 11 när den delen är byggd.

| Input, select eller checkbox | Id |
| --- | --- |
| Titel | `#admin-title` |
| Kursnummer | `#admin-number` |
| Dagar | `#admin-days` |
| Pris | `#admin-price` |
| Datum | `#admin-date` |
| Studieform | `#admin-study-mode` |
| Populär, checkbox | `#admin-popular` |
| Aktuell, checkbox | `#admin-current` |

## Färdiga övningsvärden

Alla uppgifter nedan är påhittade. Kopiera de värden du behöver. Skriv själv JavaScript-strukturen som använder dem. Det här är övningsdata, inga extra G-krav.

### Två kurser att lägga till via form

| Uppgift | Ny kurs 1 | Ny kurs 2 |
| --- | --- | --- |
| `id, om ledigt` | `4` | `5` |
| `titel` | `HTML och CSS från grunden` | `JavaScript fortsättning` |
| `kursnummer` | `WCE-104` | `WCE-105` |
| `antal dagar` | `4` | `3` |
| `pris i kronor` | `6500` | `6900` |
| `datum` | `2027-03-08` | `2027-03-22` |
| `bildsökväg` | `images/html-css.svg` | `images/html-css.svg` |
| `bildbeskrivning` | `Illustration av HTML och CSS` | `Illustration av HTML och CSS` |
| `klassrum` | `true` | `false` |
| `distans` | `true` | `true` |
| `populär` | `false` | `false` |
| `aktuell` | `true` | `true` |

Koden ska skapa ett unikt id. Skriv inte in ett id som redan används. Båda kurserna kan använda samma standardbild, ingen bilduppladdning behövs.

Knapp och bekräftelse:
```text
Lägg till kurs
Kursen har lagts till.
```

Feltext:
```text
Kontrollera att titeln och kursnumret är ifyllda, att antal dagar är större än noll och att priset inte är negativt.
```

Testa `-1` som pris och `0` som antal dagar. Inget av dessa test ska skapa en kurs.

## Klar när

- [ ] Lägg till två olika kurser. Båda finns i översikten efter sidbyte och kan öppnas. Boka en ny kurs och kontrollera deltagarlistan i steg 11. Felaktiga värden skapar ingen kurs.

Markera steget i huvudfilen först när kontrollen fungerar.
