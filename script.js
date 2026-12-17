
/* =========================
   1. COUNTDOWN FUNCTION
========================= */

function updateCountdowns() {
    const timers = document.querySelectorAll(".countdown");

    timers.forEach(timer => {
        const targetDate = new Date(timer.dataset.date).getTime();
        const now = Date.now();
        const difference = targetDate - now;

        if (isNaN(targetDate)) {
            timer.textContent = "Invalid event date";
            return;
        }

        if (difference <= 0) {
            timer.innerHTML =
                '<strong class="launch-message">LAUNCH TIME!</strong>';
            return;
        }

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        timer.querySelector(".days").textContent = days;
        timer.querySelector(".hours").textContent =
            String(hours).padStart(2, "0");
        timer.querySelector(".minutes").textContent =
            String(minutes).padStart(2, "0");
        timer.querySelector(".seconds").textContent =
            String(seconds).padStart(2, "0");
    });
}

updateCountdowns();
setInterval(updateCountdowns, 1000);


/* =========================
   2. SHARE EVENT
========================= */

async function shareEvent(button) {
    const eventCard = button.closest(".event-card");
    const eventName = eventCard.querySelector(".event-info h3").textContent;

    const shareData = {
        title: "LaunchVerse",
        text: "Check out this upcoming event on LaunchVerse: " + eventName,
        url: window.location.href
    };

    try {
        if (navigator.share) {
            await navigator.share(shareData);
        } else if (
            navigator.clipboard &&
            window.isSecureContext
        ) {
            await navigator.clipboard.writeText(
                shareData.text + " " + shareData.url
            );

            alert("Share link copied!");
        } else {
            prompt("Copy this website link:", shareData.url);
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            alert("Sharing is unavailable right now.");
        }
    }
}


/* =========================
   3. CONNECT SHARE BUTTONS
========================= */

document.querySelectorAll(".share-button").forEach(button => {
    button.addEventListener("click", function () {
        shareEvent(this);
    });
});


/* =========================
   4. AUTOMATIC COPYRIGHT YEAR
========================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

/* LAUNCHVERSE INDIVIDUAL EVENT DETAILS */

const eventDatabase = {
    "future-ai": {
        title: "Future AI",
        category: "Technology",
        description: "Discover the next generation of artificial intelligence and its upcoming innovations.",
        date: "2027-03-01T00:00:00+05:30"
},
    "next-chapter": {
    title: "The Next Chapter",
    category: "Movies & Series",
    description: "Discover the upcoming movie release and its launch countdown.",
    date: "2027-01-01T00:00:00+05:30"
},
    "next-gen-tech": {
    title: "Next Gen Tech",
    category: "Technology",
    description: "Explore upcoming next-generation technology and innovation.",
    date: "2027-04-01T00:00:00+05:30"
},
    "galaxy-rising": {
        title: "Galaxy Rising",
        category: "Movies & Series",
        description: "Get ready for an exciting new cinematic experience.",
        date: "2027-02-01T00:00:00+05:30"
    },

    "cyber-racing": {
        title: "Cyber Racing",
        category: "Games & Gaming",
        description: "Explore the next generation of futuristic racing games.",
        date: "2027-02-10T00:00:00+05:30"
    }
};

function loadEventDetails() {
    const container = document.getElementById("event-details");

    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const eventId = params.get("id");
    const event = eventDatabase[eventId];

    if (!event) {
        container.innerHTML = `
            <h1>Event Not Found</h1>
            <p>This event does not exist or its link is incorrect.</p>
            <a href="index.html">Return Home</a>
        `;
        return;
    }

    document.title = event.title + " | LaunchVerse";

    container.innerHTML = `
        <span class="tag">${event.category}</span>

        <h1>${event.title}</h1>

        <p>${event.description}</p>

        <h2>Launch Countdown</h2>

        <div class="countdown"
             data-date="${event.date}">

            <div class="time-box">
                <span class="days">0</span>
                <small>Days</small>
            </div>

            <div class="time-box">
                <span class="hours">00</span>
                <small>Hours</small>
            </div>

            <div class="time-box">
                <span class="minutes">00</span>
                <small>Minutes</small>
            </div>

            <div class="time-box">
                <span class="seconds">00</span>
                <small>Seconds</small>
            </div>

        </div>

        <p>Launch Date: ${new Date(event.date).toLocaleString("en-IN")}</p>
    `;

    updateCountdowns();
}

loadEventDetails();


/* =================================
   5. LAUNCHVERSE UNIVERSE EXPLORER
================================= */

const universeWorlds = {
    movies: {
        category: "CINEMATIC DIMENSION",
        title: "Movie Universe",
        description:
            "Enter a world of cinematic adventures. Discover upcoming movies, legendary characters, film franchises and extraordinary stories.",
        link: "movies.html"
    },

    games: {
        category: "GAMING DIMENSION",
        title: "Gaming Universe",
        description:
            "Enter the gaming dimension. Discover upcoming game releases, gaming adventures and interactive experiences.",
        link: "games.html"
    },

    technology: {
        category: "FUTURE DIMENSION",
        title: "Technology Universe",
        description:
            "Explore tomorrow's innovations, artificial intelligence, futuristic gadgets and emerging technologies.",
        link: "technology.html"
    },

    series: {
        category: "STORY DIMENSION",
        title: "Series Universe",
        description:
            "Explore television series, seasons, characters and connected storylines. Every story opens another world.",
        link: "movies.html"
    }
};

const universePlanets = document.querySelectorAll(".planet");

const worldPanel = document.getElementById("world-panel");

if (universePlanets.length > 0 && worldPanel) {

    universePlanets.forEach(planet => {

        planet.addEventListener("click", function () {

            const worldId = this.dataset.world;
            const world = universeWorlds[worldId];

            if (!world) return;

            document.getElementById("world-category")
                .textContent = world.category;

            document.getElementById("world-title")
                .textContent = world.title;

            document.getElementById("world-description")
                .textContent = world.description;

            document.getElementById("world-link")
                .href = world.link;

            worldPanel.hidden = false;

            worldPanel.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

    });

    document.getElementById("world-close")
        .addEventListener("click", function () {

            worldPanel.hidden = true;

        });

}
