# Visa en kurs i taget

Gör en punkt i taget. Skriv JavaScript själv.

1. Läs id från adressen på kurs.html.
2. Hitta kursen med find och hantera okänt eller saknat id.
3. Visa titel, kursnummer, dagar, klassrum/distans, bild och planerat datum.
4. Lägg till en bokningslänk till konto.html som behåller kurs-id.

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

Om du använder frågeparametern `id`, prova `kurs.html?id=1`, `kurs.html?id=2`, `kurs.html?id=3`, `kurs.html?id=999` och `kurs.html` utan id. De två sista ska visa ett begripligt meddelande.

Exempel på nästa adress för kurs 1: `konto.html?id=1`.

## Klar när

- [ ] Prova varje kurs, omladdning och ett påhittat id. Alla obligatoriska uppgifter syns.

Markera steget i huvudfilen först när kontrollen fungerar.
