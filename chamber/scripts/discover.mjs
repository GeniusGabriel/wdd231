import places from "../data/places.mjs";
const discoverGrid = document.querySelector("#discover-grid");
places.forEach((place, index) => {
    const card = document.createElement("article");

    card.classList.add("place-card", `card${index + 1}`);

    card.innerHTML = `
        <h2>${place.name}</h2>
        <figure>
            <img src="${place.image}" alt="${place.name}" loading="lazy">
        </figure>
        <address>${place.address}</address>
        <p>${place.description}</p>
        <button type="button" class="learn-more">Learn More</button>
    `;

    discoverGrid.appendChild(card);
});
// VISITOR MESSAGE
const visitMessage = document.querySelector("#visit-message");

const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

if (lastVisit === null) {
    visitMessage.textContent =
        "Welcome! Let us know if you have any questions.";
} else {
    const timeDifference = currentVisit - Number(lastVisit);
    const hoursDifference = timeDifference / (1000 * 60 * 60);

    if (hoursDifference < 24) {
        visitMessage.textContent = "Back so soon! Awesome!";
    } else {
        const daysDifference = Math.floor(hoursDifference / 24);

        visitMessage.textContent =
            `You last visited ${daysDifference} days ago.`;
    }
}

localStorage.setItem("lastVisit", currentVisit);