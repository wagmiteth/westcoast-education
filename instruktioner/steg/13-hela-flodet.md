# Testa allt tillsammans

Gör en punkt i taget. Skriv JavaScript själv. HTML och CSS är förberedda. [HTML-karta och engelska kodtermer](../HTML-KARTA.md).

1. Följ SLUTKONTROLL.md och markera bara det du faktiskt testat.
2. Testa en ny browser session utan sparad demodata.
3. Testa fel: saknat id, tomma inputs, negativt pris och en kurs utan kunder.
4. Öppna DevTools, webbläsarens utvecklarverktyg, och välj Console. Rätta första error först och testa sedan om berörda flöden.
5. Förklara din egen JavaScript-kod högt. Skilj på array, object, property, element, selector och event med hjälp av [ordlistan](../HTML-KARTA.md#ordlista).

## Färdiga övningsvärden

Alla uppgifter nedan är påhittade. Kopiera de värden du behöver. Skriv själv JavaScript-strukturen som använder dem. Det här är övningsdata, inga extra G-krav.

### Sammanhängande testomgång

Börja med startdata från steg 3. Återställ bara appens egna demodata när du behöver börja om, inte webbläsarens övriga data.

1. JavaScript ska visa Alex som deltagare, UX-design ska visa Kim och SQL ska sakna deltagare.
2. Använd Robin från [steg 9](09-boka.md) för en ny bokning på JavaScript, Klassrum.
3. Använd Sam från [steg 9](09-boka.md) för en ny bokning på UX-design, Distans.
4. Lägg till de två kurserna med värdena i [steg 10](10-admin-formular.md).
5. Boka HTML och CSS med Jamie från [steg 11](11-admin-deltagare.md). Jamie ska bara visas under den kursen.

### Värden som ska ge ett begripligt fel

| Test | Värde |
| --- | --- |
| `Okänt kurs-id` | `999` |
| `Ogiltig e-post` | `alex` |
| `Negativt pris` | `-1` |
| `Ogiltigt antal dagar` | `0` |

Testa också tomt namn och en detaljadress utan id. Vid fel ska ingen ny kurs eller bokning skapas.

Förväntat antal efter exakt denna testomgång: 5 kurser och 5 bokningar. Det förutsätter startens 3 kurser och 2 bokningar och att varje testbokning görs en gång.

## Klar när

- [ ] Alla kravkontroller är godkända och inga fel visas i Console under testflödena.

Markera steget i huvudfilen först när kontrollen fungerar.
