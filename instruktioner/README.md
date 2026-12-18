# Westcoast Education: steg för G

Mål: du bygger själv en komplett prototyp som uppfyller de publicerade G-kraven. Läraren bedömer resultatet; checklistan är ingen garanti för betyg.

## Ditt ansvar: JavaScript

Alla sex HTML-sidor och gemensam CSS är förberedda. Forms, inputs, containers, labels och buttons finns redan. Du skriver JavaScript som läser data, skapar upprepade course cards och kopplar events till rätt element.

Instruktionerna använder engelska kodtermer med svenska förklaringar. [HTML-kartan](HTML-KARTA.md) visar exakt vilka ids som finns på varje sida. Du behöver inte byta namn på dina befintliga svenska JavaScript-properties.

## Börja här

1. Öppna hela mappen `westcoast-education` i VS Code med **File → Open Folder**.
2. Läs [kraven](KRAV-OCH-KALLOR.md) och börja med [steg 1](steg/01-las-kraven.md).
3. Öppna den här guiden med **Markdown: Open Preview to the Side**. Klicka på ett steg i veckoplanen och arbeta i appens filer bredvid guiden.
4. Starta [index.html](../index.html) med Live Server. Skriv din egen JavaScript-kod i [js/app.js](../js/app.js).
5. Spara efter varje fungerande steg. Använd **Source Control → Stage Changes → Commit → Sync Changes**.

Repot är privat under arbetet. När du gör det publikt i steg 14 blir även instruktionerna synliga.

## Färdiga övningsvärden

Varje steg innehåller färdiga texter eller testvärden att kopiera. I [steg 3](steg/03-kursdata.md) finns alla startkurser, kunder och bokningar. Använd samma värden genom uppgiften, så kan du fokusera på att lära dig koden. Värdena är vanliga texter, tal och ja/nej-uppgifter. Du skriver själv JavaScript-strukturen.

## Veckoplan

Klicka på varje steg för instruktioner. Bocka av det när du klarat testet längst ner i steget. Skriv koden i westcoast-education och behåll guiden här.

### Måndag 14 december

Läs kraven och testa de färdiga sidmallarna med Live Server. Skapa sedan tre påhittade kurser i js/app.js. Börja med en kurs och kontrollera den i Console innan du lägger till fler. Koppla en testkund till en kurs via en bokning.

- [ ] [Avgränsa arbetet](steg/01-las-kraven.md)
- [ ] [Skapa sidornas grund](steg/02-skapa-sidor.md)
- [ ] [Skapa din kursdata](steg/03-kursdata.md)

### Tisdag 15 december

Visa ett course card per kurs och ett urval på startsidan. Klicka på två olika kurser och kontrollera att rätt bild, datum och studieform visas för varje kurs.

- [ ] [Visa kurser från array](steg/04-kursoversikt.md)
- [ ] [Visa aktuella och populära kurser](steg/05-populara.md)
- [ ] [Visa en kurs i taget](steg/06-detaljer.md)

### Onsdag 16 december

Gå från vald kurs via demokontot till bokningen. Fyll i kunduppgifter och välj studieform. Boka två olika kurser och kontrollera att rätt kurs står i varje bekräftelse.

- [ ] [Simulera konto](steg/07-konto.md)
- [ ] [Läs kundens uppgifter](steg/08-bokningsformular.md)
- [ ] [Skapa en bokning](steg/09-boka.md)

### Torsdag 17 december

Lägg till en kurs i admin, öppna den i kursöversikten och boka den. Gå tillbaka till admin och kontrollera att kunden bara syns på rätt kurs.

- [ ] [Lägg till kurser](steg/10-admin-formular.md)
- [ ] [Visa bokade kunder](steg/11-admin-deltagare.md)

### Fredag 18 december

Testa hela flödet på mobil och stor skärm. Börja med tom lagring och gå igenom [slutkontrollen](SLUTKONTROLL.md). Rätta fel innan du finslipar utseendet.

- [ ] [Gör sidan användbar](steg/12-mobil-och-navigation.md)
- [ ] [Testa allt tillsammans](steg/13-hela-flodet.md)

### Lördag 19 december

Pusha den testade versionen. Gör bara appens repo publikt när du är klar. Kontrollera länken utan inloggning och provkör zipfilen innan du lämnar in båda.

- [ ] [Gör leveransen klar](steg/14-forbered-inlamning.md)
- [ ] [Lämna in och verifiera](steg/15-lamna-in.md)

### Söndag 20 december

Reservdag om något återstår. Kontrollera att Itslearning visar att uppgiften är inlämnad.

## Leverans

Deadline verifierad 14 december: **22 december 2026 kl. 23:59**. Inlämningen stängs efter tidsgränsen. Lämna både publik GitHub-länk och zipfil på itslearning. Sikta på att lämna in senast 20 december för att ha marginal.
