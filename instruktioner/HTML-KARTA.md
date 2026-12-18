# HTML-karta och engelska kodtermer

HTML och CSS är förberedda. Du skriver JavaScript i `js/app.js`. Du ska inte behöva skapa sidornas forms eller containers själv.

Sidornas synliga texter är på svenska. Kodtermer och HTML-id:n är på engelska. Dina befintliga JavaScript-variabler och properties får behålla sina namn. Till exempel kan värdet i din property `titel` visas i HTML-elementet med id `course-title`.

## Ordlista

| Term | Betydelse i den här uppgiften |
| --- | --- |
| element | En del av HTML, till exempel `div`, `h1`, `input` eller `form` |
| container | Ett element som innehåller andra element. Det finns ingen särskild HTML-tag som heter container |
| id | Ett unikt namn på ett HTML-element inom sidan. Det är inte samma sak som kursens id i din array |
| selector | Text som används för att hitta ett element. `#course-list` söker efter id `course-list` |
| class | Ett namn för gemensam CSS. Flera elements kan ha class `course-card` |
| heading | En rubrik, till exempel `h1`, `h2` eller `h3` |
| card | En kursruta. Du skapar ett `article` med class `course-card` med JavaScript |
| image | En bild, HTML-elementet `img`. `src` är filens path, `alt` beskriver bilden |
| link | En klickbar länk, HTML-elementet `a`. `href` är adressen |
| form | Ett formulär som samlar inputs och en submit-button |
| label | Texten som beskriver en input. `for` matchar input-elementets id |
| input | Ett inmatningsfält. Läs texten med `value` |
| select | En lista där besökaren väljer ett alternativ |
| option | Ett alternativ inuti en select. Dess `value` är värdet JavaScript får |
| checkbox | En kryssruta. Läs dess boolean-värde med `checked` |
| button | En knapp. `type="submit"` skickar ett submit-event till sin form |
| fieldset | Ett element som grupperar inputs. `disabled` stänger av hela gruppen |
| message | En textyta för resultat eller fel |
| confirmation | Bekräftelsen som visas efter en giltig bokning |
| event | Något som händer, exempelvis `submit` eller `change` |
| event listener | En koppling som lyssnar efter ett event på ett element, skapad med `addEventListener()` |
| variable | Ett namn som håller ett värde, deklarerat med exempelvis `const` eller `let` |
| data type | Sorten av värde, exempelvis string, number eller boolean |
| reload | Att ladda om sidan i webbläsaren |
| default behavior | Det webbläsaren normalt gör, till exempel skickar ett form vid submit. `preventDefault()` stoppar det |
| handler | Funktionen som körs när ett event inträffar |
| array | En lista med värden, exempelvis dina course objects |
| object | Flera namngivna uppgifter om en sak, exempelvis en kurs |
| property | En namngiven uppgift i ett object, exempelvis titel eller pris |
| string | Ett textvärde, med citattecken eller backticks runt i JavaScript |
| number | Ett tal, utan citattecken |
| boolean | `true` eller `false`, utan citattecken eller backticks |
| query parameter | En uppgift i URL efter frågetecknet, till exempel `id` i `kurs.html?id=1` |
| Console | Fliken i webbläsarens DevTools där du ser errors och `console.log()` |
| path | Sökvägen till en fil, exempelvis `images/javascript.svg` |

## När du börjar på en sida

1. Spara din JavaScript-fil innan du testar. Kod som bara finns osparad i VS Code körs inte av Live Server.
2. Öppna sidan genom samma Live Server och port.
3. Hitta sidans element med en selector. Kontrollera att det finns innan du använder det, eftersom samma JavaScript laddas på alla sidor.
4. Fyll eller koppla bara elementen för den aktuella sidan.

HTML-id:n är redan bestämda och matchar stegen. Ett `#` ingår i id-selectorn i JavaScript, men inte i HTML-elementets id-värde.

## Course cards

Course cards skapas av din JavaScript i steg 4 och 5, så att de kommer från arrayen. Grundlayouten och CSS är redan klara.

| Del som JavaScript skapar | HTML-tag eller class |
| --- | --- |
| Card | `article` med class `course-card` |
| Bild | `img`, med `src` och `alt` från kursen |
| Kurstitel i kursöversikten | `h2` |
| Kurstitel på startsidan | `h3` |
| Eventuell extra information | `p` |
| Detaljlänk | `a`, med `href` till kursens id |

Använd `textContent` för text, `className` för class och `appendChild()` för att lägga in ett nytt element. Instruktionerna beskriver delarna, du skriver själv JavaScript-lösningen. Du behöver inte skapa en ny HTML-fil för varje kurs.

## Synlighet och aktivering

| Element | Från början | När din JavaScript ändrar det |
| --- | --- | --- |
| `#course-details` | `hidden` | Visa när kursen har hittats |
| `#book-course-link` | `hidden` | Sätt rätt `href` och visa när kursen har hittats |
| `#continue-booking-link` | `hidden` | Sätt rätt `href` och visa efter demoinloggning |
| `#booking-fields` | `disabled` | Aktivera efter giltig kurs och demoinloggning |
| `#booking-classroom-option` | `disabled` | Aktivera om vald kurs erbjuder Klassrum |
| `#booking-remote-option` | `disabled` | Aktivera om vald kurs erbjuder Distans |
| `#booking-confirmation` | `hidden` | Fyll med rätt bokning och visa när bokningen sparats |

`hidden = false` visar ett element. `disabled = false` aktiverar en input, option eller fieldset. Det här styr presentationen i en prototyp, inte verklig säkerhet. Din JavaScript måste också kontrollera kursval och demoinloggning.

## Forms och värden

Inputs har labels, input-types och grundläggande HTML-validation på plats. Du kopplar `submit`-event, använder `preventDefault()` och läser `value`. En `number`-input ger text via `value`, så omvandla när du behöver ett tal. Ett mobilnummer ska däremot fortsätta vara en string.

Registrering använder namn och e-post. Demoinloggning använder en demokunds e-post. Booking använder kundnamn, faktureringsadress, e-post, mobilnummer och studieform. All data ska vara påhittad.

Admins select för studieform ger `Klassrum`, `Distans` eller `both`. `both` betyder att du ska sätta båda studieformerna i ditt course object. Booking-select har redan två options som JavaScript aktiverar utifrån den valda kursen. Admins course select får däremot sina course options från kursarrayen med JavaScript.

## Alla element per sida

Tabellerna visar befintliga id:n, HTML-tags och startläge. Labels och synliga texter finns i respektive HTML-fil.

### index.html

| Selector | HTML-element | Startläge |
| --- | --- | --- |
| `#main-content` | `main` | Synligt |
| `#popular-heading` | `h2` | Synligt |
| `#popular-courses` | `div` | Synligt |
| `#popular-message` | `p` | Synligt |
| `#current-heading` | `h2` | Synligt |
| `#current-courses` | `div` | Synligt |
| `#current-message` | `p` | Synligt |

### kurser.html

| Selector | HTML-element | Startläge |
| --- | --- | --- |
| `#main-content` | `main` | Synligt |
| `#course-list` | `div` | Synligt |
| `#course-list-message` | `p` | Synligt |

### kurs.html

| Selector | HTML-element | Startläge |
| --- | --- | --- |
| `#main-content` | `main` | Synligt |
| `#course-title` | `h1` | Synligt |
| `#course-message` | `p` | Synligt |
| `#course-details` | `section` | Dolt |
| `#course-image` | `img` | Synligt |
| `#course-number` | `dd` | Synligt |
| `#course-days` | `dd` | Synligt |
| `#course-price` | `dd` | Synligt |
| `#course-date` | `dd` | Synligt |
| `#course-study-mode` | `dd` | Synligt |
| `#book-course-link` | `a` | Dolt |

### konto.html

| Selector | HTML-element | Startläge |
| --- | --- | --- |
| `#main-content` | `main` | Synligt |
| `#account-course` | `p` | Synligt |
| `#account-message` | `p` | Synligt |
| `#register-heading` | `h2` | Synligt |
| `#register-form` | `form` | Synligt |
| `#register-name` | `input` | Synligt |
| `#register-email` | `input` | Synligt |
| `#login-heading` | `h2` | Synligt |
| `#login-form` | `form` | Synligt |
| `#login-email` | `input` | Synligt |
| `#continue-booking-link` | `a` | Dolt |

### bokning.html

| Selector | HTML-element | Startläge |
| --- | --- | --- |
| `#main-content` | `main` | Synligt |
| `#booking-message` | `p` | Synligt |
| `#booking-heading` | `h2` | Synligt |
| `#booking-form` | `form` | Synligt |
| `#booking-fields` | `fieldset` | Avstängt |
| `#booking-name` | `input` | Inuti avstängd fieldset |
| `#booking-address` | `input` | Inuti avstängd fieldset |
| `#booking-email` | `input` | Inuti avstängd fieldset |
| `#booking-phone` | `input` | Inuti avstängd fieldset |
| `#booking-study-mode` | `select` | Inuti avstängd fieldset |
| `#booking-classroom-option` | `option` | Avstängt |
| `#booking-remote-option` | `option` | Avstängt |
| `#booking-submit` | `button` | Inuti avstängd fieldset |
| `#booking-summary-heading` | `h2` | Synligt |
| `#booking-course-title` | `p` | Synligt |
| `#booking-course-date` | `dd` | Synligt |
| `#booking-course-price` | `dd` | Synligt |
| `#booking-confirmation` | `section` | Dolt |
| `#confirmation-heading` | `h2` | Synligt |
| `#confirmation-name` | `dd` | Synligt |
| `#confirmation-course` | `dd` | Synligt |
| `#confirmation-date` | `dd` | Synligt |
| `#confirmation-study-mode` | `dd` | Synligt |

### admin.html

| Selector | HTML-element | Startläge |
| --- | --- | --- |
| `#main-content` | `main` | Synligt |
| `#admin-course-heading` | `h2` | Synligt |
| `#course-form` | `form` | Synligt |
| `#admin-title` | `input` | Synligt |
| `#admin-number` | `input` | Synligt |
| `#admin-days` | `input` | Synligt |
| `#admin-price` | `input` | Synligt |
| `#admin-date` | `input` | Synligt |
| `#admin-study-mode` | `select` | Synligt |
| `#admin-popular` | `input` | Synligt |
| `#admin-current` | `input` | Synligt |
| `#admin-course-message` | `p` | Synligt |
| `#attendees-heading` | `h2` | Synligt |
| `#admin-course-select` | `select` | Synligt |
| `#attendee-message` | `p` | Synligt |
| `#attendee-list` | `ul` | Synligt |
