# Visa course cards från arrayen

Gör en punkt i taget. Skriv JavaScript själv. HTML och CSS är förberedda. [HTML-karta och engelska kodtermer](../HTML-KARTA.md).

1. Öppna `kurser.html`. Där finns redan en `div` med id `course-list`. Det är din container, HTML-elementet där alla course cards ska hamna.
2. Använd `document.querySelector()` för att hitta containern. En selector beskriver vilket element du söker. `#course-list` betyder elementet med detta id. Spara resultatet i en variabel.
3. Kontrollera att containern finns innan du använder den, eftersom samma JavaScript-fil laddas på alla sidor.
4. Loopa över kursarrayen och skapa ett card per kurs med `document.createElement()`. Använd ett `article` med class `course-card`, ett `img`, en `h2` och en `a`. CSS för card finns redan.
5. Fyll heading med `textContent`, bilden med `src` och `alt`, och link med `href`. Lägg ihop elementen med `appendChild()` och lägg card i containern.
6. Låt varje link peka på kursens eget id, till exempel `kurs.html?id=1`. Ändra en titel i arrayen och kontrollera resultatet efter reload.

### Din första lilla uppgift

Hitta bara containern och visa det hämtade elementet med `console.log()`. Skriv inte hela card-loopen ännu.

| Del | Exakt namn | Vad du gör med JavaScript |
| --- | --- | --- |
| Container | `#course-list` | Lägg in ett card per kurs |
| Message | `#course-list-message` | Visa text om arrayen är tom |
| Card class | `course-card` | Sätt denna class på varje nytt `article` |

HTML, CSS och containern är klara. Du skriver JavaScript som skapar kursinnehållet.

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

Förslag på detaljadresser, om du väljer query parameter `id`:
```text
kurs.html?id=1
kurs.html?id=2
kurs.html?id=3
```

En query parameter är en uppgift efter frågetecknet i en webbadress. Här anger den vilken kurs som ska visas.

Testtitel för kurs 1:
```text
JavaScript för nybörjare
```

Återställ sedan titeln till `JavaScript från grunden`. Hämta kortens värden från din befintliga array, skapa inte en andra kurslista.

## Klar när

- [ ] Kurskorten kommer från JavaScript-arrayen. Alla detaljlänkar har rätt id.

Markera steget i huvudfilen först när kontrollen fungerar.
