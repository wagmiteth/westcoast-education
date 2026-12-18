# Skapa en bokning

Gör en punkt i taget. Skriv JavaScript själv. HTML och CSS är förberedda. [HTML-karta och engelska kodtermer](../HTML-KARTA.md).

1. Fortsätt i samma submit-handler för `#booking-form` som i steg 8. En handler är funktionen som körs när ett event inträffar. Skapa inte en andra handler som bokar samma kurs en gång till.
2. Skapa eller uppdatera kundens object från den giltiga formen. Skapa en bokning som kopplar kund-id till rätt kurs-id och studieform.
3. Fyll `#confirmation-name`, `#confirmation-course`, `#confirmation-date` och `#confirmation-study-mode` med den faktiska bokningens värden.
4. Visa containern `#booking-confirmation` genom att sätta dess `hidden`-property till `false`. Visa också ett kort message i `#booking-message`. Stäng av `#booking-submit` efter lyckad bokning för att undvika oavsiktlig dubbelbokning med samma button.
5. Gör data tillgänglig på administrationssidan. `localStorage` lagrar data i webbläsaren mellan sidbyten. `JSON` kan omvandla arrays till text och tillbaka.
6. Om du använder lagring: läs befintlig data före startdata och spara efter ändringar.

Confirmation-layouten är färdig i HTML. Du fyller den med JavaScript.

## Färdiga övningsvärden

Alla uppgifter nedan är påhittade. Kopiera de värden du behöver. Skriv själv JavaScript-strukturen som använder dem. Det här är övningsdata, inga extra G-krav.

### Två nya testbokningar

Startbokningarna från steg 3 finns redan. Använd dessa andra kunder när du testar formuläret, så går det att skilja nya bokningar från startdata.

| Uppgift | Ny kund 1 | Ny kund 2 |
| --- | --- | --- |
| `id` | `103` | `104` |
| `namn` | `Robin Testsson` | `Sam Exempelsson` |
| `faktureringsadress` | `Demogatan 3, 123 45 Exempelstad` | `Provvägen 4, 123 45 Exempelstad` |
| `e-post` | `robin@example.com` | `sam@example.com` |
| `mobilnummer` | `0700000002` | `0700000003` |

| Boknings-id | Kund-id | Kurs-id | Studieform |
| --- | --- | --- | --- |
| `1003` | `103` | `1` | `Klassrum` |
| `1004` | `104` | `2` | `Distans` |

Id-värdena är exempel för en första testomgång. Om de redan används behöver koden skapa nya unika id.

Exempel på synlig bekräftelse för Robin:
```text
Tack Robin Testsson!
Du har bokat JavaScript från grunden.
Kursstart: 2027-01-18
Studieform: Klassrum
```

Bekräftelsen ska byggas från den faktiska bokningen. Efter de två nya bokningarna ska JavaScript ha Alex och Robin, UX-design ha Kim och Sam, och SQL fortfarande sakna deltagare.

## Klar när

- [ ] Boka kurs A och sedan B med olika demokunder. Uppgifterna hamnar på rätt kurs och överlever sidbytet till admin.

Markera steget i huvudfilen först när kontrollen fungerar.
