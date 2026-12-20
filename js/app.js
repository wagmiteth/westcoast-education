const kurser = [
  {  name: "Javascript",
    id:1,
    titel:`JavaScript från grunden`,
    kursnummer:`WCE-101`,
    antalDagar:5,
    pris:7900,
    datum: `2027-01-18`,
    bildsökväg: `images/javascript.svg`,
    bildbeskrivning:`Illustration av en dator med JavaScript`,
    plats: `klassrum`,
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
    plats: `klassrum`,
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
    plats: `distans`,
    populär: true,
    aktuell: false
}
]
  
const kunder = [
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