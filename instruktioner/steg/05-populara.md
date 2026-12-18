# Visa aktuella och populära kurser

Gör en punkt i taget. Skriv JavaScript själv. HTML och CSS är förberedda. [HTML-karta och engelska kodtermer](../HTML-KARTA.md).

1. Använd dina boolean-properties för att välja populära respektive aktuella kurser ur samma array.
2. Hitta de färdiga containers på `index.html`: `#popular-courses` och `#current-courses`.
3. Skapa course cards för varje urval. Använd samma class `course-card` som i steg 4, men en `h3` inne i varje card eftersom sektionen redan har en `h2`.
4. Lägg respektive urval i rätt container och låt links gå till kursens id.
5. Visa ett message i `#popular-message` respektive `#current-message` om urvalet är tomt.

Containers och CSS finns redan. Ändra inte HTML för varje ny kurs.

## Färdiga övningsvärden

Alla uppgifter nedan är påhittade. Kopiera de värden du behöver. Skriv själv JavaScript-strukturen som använder dem. Det här är övningsdata, inga extra G-krav.

### Markeringar och förväntat urval

| Kurs-id | Titel | populär | aktuell |
| --- | --- | --- | --- |
| `1` | `JavaScript från grunden` | `true` | `true` |
| `2` | `UX-design i praktiken` | `true` | `false` |
| `3` | `Databaser med SQL` | `false` | `true` |

Rubriker:
```text
Populära kurser
Aktuella kurser
```

Text för tomt urval:
```text
Inga kurser att visa just nu.
```

Med startvärdena ska populära visa JavaScript och UX-design. Aktuella ska visa JavaScript och SQL. Markeringarna väljer du själv, de behöver inte räknas fram från bokningar eller datum.

## Klar när

- [ ] Startsidan visar rätt urval. Läraren godkände att detta ligger på startsidan den 11 december.

Markera steget i huvudfilen först när kontrollen fungerar.
