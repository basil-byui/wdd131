
/* Array of Temple Objects */

const temples = [
    {   templeName:"Johannesburg South Africa Temple",
        location: "Johannesburg, South Africa",
        dedicated: "1985, August, 24",
        area: 19184,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/johannesburg-south-africa-temple/johannesburg-south-africa-temple-22483.jpg"
    },
    
    {
        templeName: "Durban South Africa Temple",
        location: "Durban, South Africa",
        dedicated: "2020, February, 16",
        area: 19860,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/durban-south-africa-temple/durban-south-africa-temple-7936.jpg"
    },

    {
        templeName: "Yigo Guam Temple",
        location: "Yigo, Guam",
        dedicated: "2018, October, 7",
        area: 6861,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/yigo-guam-temple/yigo-guam-temple-26512.jpg"
    },

    {
        templeName: "Colonia Juarez C Mexico Temple",
        location: "Colonia, Juarez Chihuahua, Mexico",
        dedicated: "1999, March, 6",
        area: 6800,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/colonia-juarez-chihuahua-mexico-temple/colonia-juarez-chihuahua-mexico-temple-1601-main.jpg"
    },

    {
        templeName: "Washington DC Temple",
        location: "Washington DC, USA",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/washington-d.c.-temple/washington-d.c.-temple-26454.jpg"
    },
    {
        templeName: "Salt Lake Temple",
        location: "Salt Lake City, Utar, USA",
        dedicated: "1893, April, 6",
        rededication: "05, December 2027",
        area: 382207,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/salt-lake-temple/salt-lake-temple-76293.jpg"
    },
    {
        templeName: "St. George Utah Temple",
        location: "St. George, Utah, USA",
        dedicated: "1877, April, 6 ",
        rededicated: "2023, December, 10",
        area: 143969,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/st.-george-utah-temple/st.-george-utah-temple-40435-main.jpg"
    },
    {
        templeName: "Apia Samoa Temple",
        location: "Apia, Samoa",
        dedicated: "1983, August, 5",
        area: 18600,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/apia-samoa-temple/apia-samoa-temple-13905-main.jpg"
    },

    {
        templeName: "San Diego California Temple",
        location: "San Diego, California, USA",
        dedicated: "1993, April, 25",
        area: 58005,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/san-diego-california-temple/san-diego-california-temple-72106.jpg"
    },
    {
        templeName: "Accra Ghana Temple",
        location: "Accra, Ghana",
        dedicated: "2004, January, 11",
        area: 17500,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/accra-ghana-temple/accra-ghana-temple-13760-main.jpg"
    },

    {
        templeName: "Logan Utah Temple",
        location: "Logan, Utah, United States",
        dedicated: "1884, May, 17",
        area: 119619,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/logan-utah-temple/logan-utah-temple-40550-main.jpg"
    },

    {
        templeName: "Rome Italy Temple",
        location: "Rome, Italy",
        dedicated: "2019, March, 10",
        area: 41010,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/rome-italy-temple/rome-italy-temple-3544.jpg"
    }



];


// Select HTML Elements

const templeContainer = document.querySelector("#temple-container");
const pageTitle = document.querySelector("#page-title");
const navLinks = document.querySelectorAll("#navigation a");


// Get the Dedicated Year

function getDedicatedYear(temple) {

    return Number(temple.dedicated.split(",")[0]);

}


// Format the Dedicated Date

function formatDate(dedicated) {

    const parts = dedicated.split(", ");

    const date = new Date(
        `${parts[1]} ${parts[2]}, ${parts[0]}`
    );

    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

}


// Display Temple Cards

function displayTemples(templeList) {

    templeContainer.innerHTML = "";

    templeList.forEach((temple) => {

        const card = document.createElement("article");

        card.classList.add("temple-card");

        card.innerHTML = `
            <h3>${temple.templeName}</h3>

            <p>
                <strong>Location:</strong>
                ${temple.location}
            </p>

            <p>
                <strong>Dedicated:</strong>
                ${formatDate(temple.dedicated)}
            </p>

            <p>
                <strong>Area:</strong>
                ${temple.area.toLocaleString("en-US")} sq ft
            </p>

            <img
                src="${temple.imageUrl}"
                alt="${temple.templeName}"
                loading="lazy">
        `;

        templeContainer.appendChild(card);

    });

}


// Filter Temples

function filterTemples(filter) {

    let filteredTemples = temples;

    if (filter === "old") {

        filteredTemples = temples.filter(
            (temple) => getDedicatedYear(temple) < 1900
        );

        pageTitle.textContent = "Old Temples";

    }

    else if (filter === "new") {

        filteredTemples = temples.filter(
            (temple) => getDedicatedYear(temple) > 2000
        );

        pageTitle.textContent = "New Temples";

    }

    else if (filter === "large") {

        filteredTemples = temples.filter(
            (temple) => temple.area > 90000
        );

        pageTitle.textContent = "Large Temples";

    }

    else if (filter === "small") {

        filteredTemples = temples.filter(
            (temple) => temple.area < 10000
        );

        pageTitle.textContent = "Small Temples";

    }

    else {

        pageTitle.textContent = "Home";

    }

    displayTemples(filteredTemples);

}


// Navigation Event Listeners

navLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

        const filter = link.dataset.filter;

        filterTemples(filter);

        navLinks.forEach((navLink) => {

            navLink.classList.remove("active");

        });

        link.classList.add("active");

        // Close mobile navigation after selecting a filter

        navigation.classList.remove("open");

        menuButton.textContent = "☰";

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


// Mobile Navigation

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {

    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");

    menuButton.textContent = isOpen ? "✕" : "☰";

    menuButton.setAttribute("aria-expanded", isOpen);

    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Footer Information

document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    document.lastModified;


// Display All Temples When Page Loads

displayTemples(temples);