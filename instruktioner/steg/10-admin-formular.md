# Lägg till kurser

Gör en punkt i taget. Skriv JavaScript själv.

1. Bygg ett formulär på admin.html för titel, kursnummer, antal dagar och kostnad.
2. Kontrollera tomma fält, giltiga tal, positiva dagar och pris minst 0.
3. Skapa ett kursobjekt med unikt id och lägg till det i kursarrayen.
4. Ange också datum och studieform i formuläret eller ge dem tydliga demovärden. Då fungerar detaljsidan och bokningen även för nya kurser. Använd en standardbild. Bilduppladdning behövs inte.
5. Visa den nya kursen och spara ändringen om du använder lagring.

## Färdiga övningsvärden

Alla uppgifter nedan är påhittade. Kopiera de värden du behöver. Skriv själv JavaScript-strukturen som använder dem. Det här är övningsdata, inga extra G-krav.

### Två kurser att lägga till via formuläret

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
