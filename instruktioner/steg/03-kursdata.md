# Skapa din kursdata

Gör en punkt i taget. Skriv JavaScript själv.

1. Skapa en JavaScript-array med minst tre påhittade kurser. Tre är en träningsrekommendation, inget officiellt minimum.
2. Ge varje kurs stabilt id, titel, kursnummer, antal dagar, pris, datum, bildsökväg, bildbeskrivning och uppgift om klassrum/distans.
3. Lägg till en markering för populär och aktuell som du själv kan välja.
4. Skapa en separat array med påhittade kunder och en med bokningar som kopplar kund-id till kurs-id.

## Färdiga övningsvärden

Alla uppgifter nedan är påhittade. Kopiera de värden du behöver. Skriv själv JavaScript-strukturen som använder dem. Det här är övningsdata, inga extra G-krav.

### Börja med en kurs

En array är en lista. Ett objekt samlar flera uppgifter om en sak. Varje kurs ska därför bli ett objekt i kurslistan.

Börja med titel och id för kurs 1. Lägg till resten en uppgift i taget. Använd sedan samma uppgifter för kurs 2 och 3.

### Kurser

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

### Vilken typ av värde?

- Id, antal dagar och pris är tal. Skriv dem utan citattecken. Priset skrivs utan mellanslag eller kr.
- Titel, kursnummer, datum, bildsökväg och bildbeskrivning är text. Text behöver citattecken i JavaScript.
- Mobilnummer är också text, så att nollan i början finns kvar.
- `true` betyder ja och `false` betyder nej. De är booleska värden och skrivs utan citattecken.
- För studieform kan du använda två egenskaper: `klassrum` och `distans`. En kurs kan då erbjuda båda.
- Ett stabilt id behåller sitt värde även om kursens titel ändras.

Tabellens radnamn beskriver uppgifterna. Du väljer egenskapsnamnen i din kod. Använd samma namn för alla kursobjekt.

### Kunder till punkt 4

| Uppgift | Kund 1 | Kund 2 |
| --- | --- | --- |
| `id` | `101` | `102` |
| `namn` | `Alex Andersson` | `Kim Svensson` |
| `faktureringsadress` | `Exempelgatan 1, 123 45 Exempelstad` | `Testvägen 2, 123 45 Exempelstad` |
| `e-post` | `alex@example.com` | `kim@example.com` |
| `mobilnummer` | `0700000000` | `0700000001` |

### Bokningar till punkt 4

En bokning kopplar ihop en kund och en kurs genom deras id.

| Boknings-id | Kund-id | Kurs-id | Studieform |
| --- | --- | --- | --- |
| `1001` | `101` | `1` | `Distans` |
| `1002` | `102` | `2` | `Distans` |

Förväntat resultat: Alex är bokad på JavaScript, Kim på UX-design. SQL-kursen har inga bokningar. Lägg in dessa som startdata en gång, inte igen vid varje sidvisning.

## Klar när

- [ ] Du kan hitta en bestämd kurs och dess bokade kunder i konsolen. Använd inga verkliga personuppgifter.

Markera steget i huvudfilen först när kontrollen fungerar.
