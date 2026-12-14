# Läs kundens uppgifter

Gör en punkt i taget. Skriv JavaScript själv.

1. Visa vilken kurs som bokas.
2. Skapa märkta fält för kundnamn, faktureringsadress, e-post och mobilnummer.
3. Låt kunden välja klassrum eller distans bland de alternativ kursen erbjuder.
4. Lyssna på submit, stoppa standardinskickningen och kontrollera obligatoriska fält.
5. Visa begripligt fel vid tom eller ogiltig inmatning.

## Färdiga övningsvärden

Alla uppgifter nedan är påhittade. Kopiera de värden du behöver. Skriv själv JavaScript-strukturen som använder dem. Det här är övningsdata, inga extra G-krav.

### Formulärvärden att kopiera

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

Testa först Alex på JavaScript med Distans. Prova sedan att lämna namnet tomt och skriva `alex` som e-post. Formuläret ska stoppa det.

## Klar när

- [ ] Felaktiga uppgifter stoppas. Enter fungerar. Du kan läsa alla fält och den valda kursen.

Markera steget i huvudfilen först när kontrollen fungerar.
