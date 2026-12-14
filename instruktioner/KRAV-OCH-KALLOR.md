# Krav och källor

Verifierat 14 december 2026 mot [itslearning](https://elevera.itslearning.com/ContentArea/ContentArea.aspx?LocationID=7028&LocationType=1&ElementID=228020), bifogad kravspecifikation (Westcoast_Education.pdf på inlämningssidan) och relevanta transkript från 7, 8 och 11 december.

## Officiella G-krav

- Steg 1 och 2 i PDF:en, framför allt sidan 3.
- Vanilla JavaScript, alltså utan exempelvis React.
- Data som JavaScript-arrayer.
- Moderna webbläsare, olika skärmstorlekar och enkel navigation.
- Publik GitHub-länk och zipfil i itslearning.

## Lärarens förenklingar

Lektion 7 den 8 december, inspelning som börjar 14:20:

- 24:28: en prototyp, fokusera på steg 1 och 2. Företagsbakgrundens chatt, betalningar och on-demand-system ska inte byggas fullt ut nu.
- 26:18: registrering kan simuleras med en bekräftelse. Detta är inte ett krav på verklig säker inloggning.
- 28:10: påhittade deltagare och kursdata i arrayer går bra.
- 29:47: AI för HTML och presentation tillåts. JavaScript ska skrivas själv.
- 34:42: ingen bilduppladdning behövs vid skapande av kurs. Standardbild går bra.

Lektion 8 den 11 december, inspelning 13:02, 7:03: aktuella/populära kurser får visas på startsidan.

Inspelningar: SharePoint → BCU26D → Delade dokument → 04. JavaScript → Recordings.
Frågor om krav: läraren hänvisar den 11 december vid 4:09 till sin mejladress i itslearning, eftersom han inte bevakar Teams regelbundet.

## Våra arbetsval, inte extra officiella krav

- Tre startkurser gör det lätt att testa urval och bokningar.
- Filnamn, antal arbetssteg och id-struktur är förslag.
- localStorage är ett sätt att föra data mellan sidor och bevara ändringar. Det anges inte separat som G-krav. Spara bara påhittade demouppgifter, aldrig lösenord.
- Okänt id, tomma listor och negativa tal är testfall för att hitta fel.
- Funktioner med tydliga namn är bra träning. Den särskilda bedömningen av DRY, KISS och Clean Code ligger under VG.

Registreringsförenklingen ersätter inte PDF:ens bokningsfält eller administrationsdel. Bokningssidan behöver kundnamn, faktureringsadress, e-post och mobilnummer.
