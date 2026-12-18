# Skapa din kursdata

Gör en punkt i taget. Skriv JavaScript själv. HTML och CSS är förberedda. [HTML-karta och engelska kodtermer](../HTML-KARTA.md).

1. Skapa en array med tre påhittade kurser. En array är en lista. Tre kurser är en träningsrekommendation, inget officiellt minimum.
2. Varje kurs blir ett object, en samling uppgifter om en kurs. Uppgifterna kallas properties. Använd id, titel, kursnummer, antal dagar, pris, datum, bildsökväg, bildbeskrivning och klassrum/distans.
3. Lägg till properties för populär och aktuell med boolean-värden, alltså `true` eller `false` utan citattecken.
4. Skapa en separat array med kunder och en med bokningar som kopplar kund-id till kurs-id.

Du behöver inte byta namn på properties som du redan har skrivit på svenska. HTML-elementens engelska id är separata namn. Din kod kopplar ihop dem senare.

## Färdiga övningsvärden

Alla uppgifter nedan är påhittade. Kopiera de värden du behöver. Skriv själv JavaScript-strukturen som använder dem. Det här är övningsdata, inga extra G-krav.

### Börja med en kurs

En array är en lista. Ett object samlar flera uppgifter om en sak. Varje kurs ska därför bli ett object i kurslistan.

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
- `true` betyder ja och `false` betyder nej. De är boolean-värden och skrivs utan citattecken.
- För studieform kan du använda två properties: `klassrum` och `distans`. En kurs kan då erbjuda båda.
- Ett stabilt id behåller sitt värde även om kursens titel ändras.

Tabellens radnamn beskriver uppgifterna. Du väljer property-namn i din kod. Använd samma namn för alla course objects. Ett namn utan citattecken får inte innehålla bindestreck, använd exempelvis `epost` i stället för `e-post`.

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

- [ ] Du kan hitta en bestämd kurs och dess bokade kunder i Console. Använd inga verkliga personuppgifter.

Markera steget i huvudfilen först när kontrollen fungerar.
