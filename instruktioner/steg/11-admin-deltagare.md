# Visa bokade kunder

Gör en punkt i taget. Skriv JavaScript själv.

1. Låt administratören välja en kurs.
2. Filtrera bokningarna på kurs-id.
3. Hitta motsvarande kunder och visa deras namn och kontaktuppgifter.
4. Visa ett tydligt meddelande för en kurs utan bokningar.
5. Kontrollera både startdata och bokningar du själv skapat.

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
