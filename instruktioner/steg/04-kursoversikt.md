# Visa kurser från arrayen

Gör en punkt i taget. Skriv JavaScript själv.

1. Hämta behållaren på kurssidan.
2. Loopa över kursarrayen och skapa ett kort per kurs med titel, bild och länk.
3. Koppla detaljlänken till kursens id.
4. Ändra en titel i arrayen och kontrollera att sidan uppdateras efter omladdning.

## Färdiga övningsvärden

Alla uppgifter nedan är påhittade. Kopiera de värden du behöver. Skriv själv JavaScript-strukturen som använder dem. Det här är övningsdata, inga extra G-krav.

### Kurskortens innehåll

| Kurs-id | Titel | Bildsökväg |
| --- | --- | --- |
| `1` | `JavaScript från grunden` | `images/javascript.svg` |
| `2` | `UX-design i praktiken` | `images/ux-design.svg` |
| `3` | `Databaser med SQL` | `images/sql.svg` |

Text på länken:
```text
Visa kurs
```

Förslag på detaljadresser, om du väljer frågeparametern `id`:
```text
kurs.html?id=1
kurs.html?id=2
kurs.html?id=3
```

En frågeparameter är en uppgift efter frågetecknet i en webbadress. Här anger den vilken kurs som ska visas.

Testtitel för kurs 1:
```text
JavaScript för nybörjare
```

Återställ sedan titeln till `JavaScript från grunden`. Hämta kortens värden från din befintliga array, skapa inte en andra kurslista.

## Klar när

- [ ] Kurskorten kommer från JavaScript-arrayen. Alla detaljlänkar har rätt id.

Markera steget i huvudfilen först när kontrollen fungerar.
