const kurser = JSON.parse(localStorage.getItem("wceKurser")) || [
  {  name: "Javascript",
    id:1,
    titel:`JavaScript från grunden`,
    kursnummer:`WCE-101`,
    antalDagar:5,
    pris:7900,
    datum: `2027-01-18`,
    bildsökväg: `images/javascript.svg`,
    bildbeskrivning:`Illustration av en dator med JavaScript`,
    plats: "Klassrum och Distans",
    populär: true,
    aktuell: true
},
   {name: "UX-Design",
    id:2,
    titel:`UX-design i praktiken`,
    kursnummer:`WCE-102`,
    antalDagar:3,
    pris:5900,
    datum: `2027-02-01`,
    bildsökväg: `images/ux-design.svg`,
    bildbeskrivning:`Illustration av ett gränssnitt för UX-design`,
    plats: "Distans",
    populär: false,
    aktuell: false
},
   {name: "SQL",
    id:3,
    titel:`Databaser med SQL`,
    kursnummer:`WCE-103`,
    antalDagar:8,
    pris:6900,
    datum: `2027-02-15`,
    bildsökväg: `images/sql.svg`,
    bildbeskrivning:`Illustration av en databas`,
    plats: "Klassrum",
    populär: true,
    aktuell: false
}
]
  
const kunder = JSON.parse(localStorage.getItem("wceKunder")) || [
    {
        id: 101,
        namn: `Alex Andersson`,
        faktureringsadress: `Exempelgatan 1, 123 45 Exempelstad`,
        epost: `alex@example.com`,
        mobilnummer: `0700000000`
    },
    {
        id: 102,
        namn: `Kim Svensson`,
        faktureringsadress: `Testvägen 2, 123 45 Exempelstad`,
        epost: `kim@example.com`,
        mobilnummer: `0700000001`
    }
]

const bokningar = JSON.parse(localStorage.getItem("wceBokningar")) || [
    {id: 1001, kundId: 101, kursId: 1, studieform: "Distans"},
    {id: 1002, kundId: 102, kursId: 2, studieform: "Distans"}
]

// 04
const courseList = document.querySelector("#course-list")

if(courseList){
    for (const kurs of kurser){
        const card = document.createElement("article")
        card.classList.add("course-card")
        const image = document.createElement("img")
        image.src = kurs.bildsökväg
        image.alt = kurs.bildbeskrivning
        const h2 = document.createElement("h2")
        h2.textContent = kurs.titel
        const a = document.createElement("a")
        a.href = `kurs.html?id=${kurs.id}`
        a.textContent = "Visa kurs"
        courseList.appendChild(card)
        card.appendChild(image)
        card.appendChild(h2)
        card.appendChild(a)

    }
}

// 05
const popularCourses = document.querySelector("#popular-courses")
const currentCourses = document.querySelector("#current-courses")

function createCourseCard(kurs, container){
        const card = document.createElement("article")
        card.classList.add("course-card")
        const image = document.createElement("img")
        image.src = kurs.bildsökväg
        image.alt = kurs.bildbeskrivning
        const h3 = document.createElement("h3")
        h3.textContent = kurs.titel
        const a = document.createElement("a")
        a.href = `kurs.html?id=${kurs.id}`
        a.textContent = "Visa kurs"
        container.appendChild(card)
        card.appendChild(image)
        card.appendChild(h3)
        card.appendChild(a)
}


if (popularCourses && currentCourses) {

    for (const kurs of kurser) {

        if (kurs.populär) {
            createCourseCard(kurs, popularCourses)
        }

        if (kurs.aktuell) {
            createCourseCard(kurs, currentCourses)
        }

    }}

// 06
const params = new URLSearchParams(window.location.search)
const kursId = Number(params.get("id"))
const valdKurs = kurser.find(kurs => kurs.id === kursId)

const courseDetails = document.querySelector("#course-details")

if (courseDetails) {
    if (valdKurs) {
        document.querySelector("#course-title").textContent = valdKurs.titel
        document.querySelector("#course-image").src = valdKurs.bildsökväg
        document.querySelector("#course-image").alt = valdKurs.bildbeskrivning
        document.querySelector("#course-number").textContent = valdKurs.kursnummer
        document.querySelector("#course-days").textContent = valdKurs.antalDagar
        document.querySelector("#course-price").textContent = valdKurs.pris + " kr"
        document.querySelector("#course-date").textContent = valdKurs.datum
        document.querySelector("#course-study-mode").textContent = valdKurs.plats
        courseDetails.hidden = false

        const bookLink = document.querySelector("#book-course-link")
        bookLink.href = `konto.html?id=${kursId}`
        bookLink.hidden = false
    } else {
        document.querySelector("#course-message").textContent = "Kursen hittades inte. Välj en kurs i kursöversikten."
    }
}

// 07
const registerForm = document.querySelector("#register-form")
const loginForm = document.querySelector("#login-form")
const accountMessage = document.querySelector("#account-message")
const continueLink = document.querySelector("#continue-booking-link")

function loggaIn(kund) {
    sessionStorage.setItem("wceKundId", kund.id)
    accountMessage.textContent = "Du är nu inloggad i demon."

    if (valdKurs) {
        continueLink.href = `bokning.html?id=${kursId}`
    } else {
        continueLink.href = "kurser.html"
        continueLink.textContent = "Välj en kurs"
    }
    continueLink.hidden = false
}

if (registerForm && loginForm) {
    if (valdKurs) {
        document.querySelector("#account-course").textContent = valdKurs.titel
    }

    registerForm.addEventListener("submit", function(event) {
        event.preventDefault()
        registerForm.after(accountMessage, continueLink)
        continueLink.hidden = true
        const namn = document.querySelector("#register-name").value.trim()
        const epost = document.querySelector("#register-email").value.trim().toLowerCase()

        if (!namn) {
            accountMessage.textContent = "Fyll i ditt namn."
            return
        }

        if (kunder.find(kund => kund.epost === epost)) {
            accountMessage.textContent = "E-postadressen finns redan. Logga in i stället."
            return
        }

        const nyKund = {
            id: kunder.length + 101,
            namn: namn,
            epost: epost,
            faktureringsadress: "",
            mobilnummer: ""
        }
        kunder.push(nyKund)
        localStorage.setItem("wceKunder", JSON.stringify(kunder))
        loggaIn(nyKund)
    })

    loginForm.addEventListener("submit", function(event) {
        event.preventDefault()
        loginForm.after(accountMessage, continueLink)
        continueLink.hidden = true
        const epost = document.querySelector("#login-email").value.trim().toLowerCase()
        const kund = kunder.find(kund => kund.epost === epost)

        if (kund) {
            loggaIn(kund)
        } else {
            accountMessage.textContent = "Kontot hittades inte. Skapa ett demokonto."
        }
    })
}

// 08
const bookingForm = document.querySelector("#booking-form")
const bookingMessage = document.querySelector("#booking-message")
const kundId = Number(sessionStorage.getItem("wceKundId"))
const valdKund = kunder.find(kund => kund.id === kundId)

if (bookingForm) {
    if (!valdKurs) {
        bookingMessage.textContent = "Kursen hittades inte. Välj en kurs i kursöversikten."
    } else if (!valdKund) {
        window.location.href = `konto.html?id=${kursId}`
    } else {
        document.querySelector("#booking-course-title").textContent = valdKurs.titel
        document.querySelector("#booking-course-date").textContent = valdKurs.datum
        document.querySelector("#booking-course-price").textContent = valdKurs.pris + " kr"

        const namn = document.querySelector("#booking-name")
        const adress = document.querySelector("#booking-address")
        const epost = document.querySelector("#booking-email")
        const mobil = document.querySelector("#booking-phone")
        const studieform = document.querySelector("#booking-study-mode")

        namn.value = valdKund.namn
        adress.value = valdKund.faktureringsadress
        epost.value = valdKund.epost
        mobil.value = valdKund.mobilnummer

        if (valdKurs.plats.includes("Klassrum")) {
            document.querySelector("#booking-classroom-option").disabled = false
        }
        if (valdKurs.plats.includes("Distans")) {
            document.querySelector("#booking-remote-option").disabled = false
        }
        document.querySelector("#booking-fields").disabled = false

        bookingForm.noValidate = true
        bookingForm.addEventListener("submit", function(event) {
            event.preventDefault()

            if (!namn.value.trim() || !adress.value.trim() || !epost.value || !mobil.value.trim()) {
                bookingMessage.textContent = "Fyll i alla obligatoriska fält."
                return
            }
            if (!epost.validity.valid) {
                bookingMessage.textContent = "Ange en giltig e-postadress."
                return
            }
            if (!studieform.value || !valdKurs.plats.includes(studieform.value)) {
                bookingMessage.textContent = "Välj en studieform som kursen erbjuder."
                return
            }

            // 09
            const nyEpost = epost.value.trim().toLowerCase()
            const annanKund = kunder.find(kund => kund.epost === nyEpost && kund.id !== kundId)
            if (annanKund) {
                bookingMessage.textContent = "E-postadressen tillhör ett annat demokonto."
                return
            }

            valdKund.namn = namn.value.trim()
            valdKund.faktureringsadress = adress.value.trim()
            valdKund.epost = nyEpost
            valdKund.mobilnummer = mobil.value.trim()
            localStorage.setItem("wceKunder", JSON.stringify(kunder))

            const bokning = {
                id: bokningar.length + 1001,
                kundId: valdKund.id,
                kursId: valdKurs.id,
                studieform: studieform.value
            }
            bokningar.push(bokning)
            localStorage.setItem("wceBokningar", JSON.stringify(bokningar))

            document.querySelector("#confirmation-name").textContent = valdKund.namn
            document.querySelector("#confirmation-course").textContent = valdKurs.titel
            document.querySelector("#confirmation-date").textContent = valdKurs.datum
            document.querySelector("#confirmation-study-mode").textContent = bokning.studieform
            document.querySelector("#booking-confirmation").hidden = false
            bookingMessage.textContent = "Din bokning är klar."
            document.querySelector("#booking-fields").disabled = true
            document.querySelector("#booking-submit").disabled = true
        })
    }
}

// 10
const courseForm = document.querySelector("#course-form")
const adminMessage = document.querySelector("#admin-course-message")

if (courseForm) {
    courseForm.noValidate = true
    courseForm.addEventListener("submit", function(event) {
        event.preventDefault()

        const titel = document.querySelector("#admin-title").value.trim()
        const kursnummer = document.querySelector("#admin-number").value.trim()
        const antalDagar = Number(document.querySelector("#admin-days").value)
        const pris = Number(document.querySelector("#admin-price").value)
        const datum = document.querySelector("#admin-date").value
        let plats = document.querySelector("#admin-study-mode").value
        const populär = document.querySelector("#admin-popular").checked
        const aktuell = document.querySelector("#admin-current").checked

        if (!titel || !kursnummer || !courseForm.checkValidity()) {
            adminMessage.textContent = "Fyll i alla fält. Ange hela dagar från 1 och ett pris från 0 kr."
            return
        }

        if (plats === "both") {
            plats = "Klassrum och Distans"
        }

        const nyKurs = {
            id: kurser.length + 1,
            name: titel,
            titel: titel,
            kursnummer: kursnummer,
            antalDagar: antalDagar,
            pris: pris,
            datum: datum,
            plats: plats,
            populär: populär,
            aktuell: aktuell,
            bildsökväg: "images/html-css.svg",
            bildbeskrivning: "Illustration av HTML och CSS"
        }
        kurser.push(nyKurs)
        addCourseOption(nyKurs)
        localStorage.setItem("wceKurser", JSON.stringify(kurser))
        adminMessage.textContent = "Kursen har lagts till."
        courseForm.reset()
    })
}

// 11
const courseSelect = document.querySelector("#admin-course-select")
const attendeeList = document.querySelector("#attendee-list")
const attendeeMessage = document.querySelector("#attendee-message")

function addCourseOption(kurs) {
    const option = document.createElement("option")
    option.value = kurs.id
    option.textContent = kurs.titel
    courseSelect.appendChild(option)
}

function showAttendees() {
    attendeeList.textContent = ""
    attendeeMessage.textContent = ""

    if (!courseSelect.value) {
        attendeeMessage.textContent = "Välj en kurs för att se deltagarna."
        return
    }

    const valtKursId = Number(courseSelect.value)
    const kursBokningar = bokningar.filter(bokning => bokning.kursId === valtKursId)

    if (kursBokningar.length === 0) {
        attendeeMessage.textContent = "Inga kunder har bokat den här kursen ännu."
        return
    }

    for (const bokning of kursBokningar) {
        const kund = kunder.find(kund => kund.id === bokning.kundId)
        const li = document.createElement("li")
        li.textContent = `${kund.namn}, ${kund.epost}, ${kund.mobilnummer}`
        attendeeList.appendChild(li)
    }
}

if (courseSelect) {
    for (const kurs of kurser) {
        addCourseOption(kurs)
    }
    showAttendees()
    courseSelect.addEventListener("change", showAttendees)
}
