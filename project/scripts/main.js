
/* =========================================
   PKAB GAS CO. LTD
   MAIN JAVASCRIPT
========================================= */

/* 1. MOBILE NAVIGATION */

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("header nav");

if (menuButton && navigation) {
    menuButton.setAttribute("aria-expanded", "false");

    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.textContent = isOpen ? "✕" : "☰";
    });
}


/* 2. BRANCH DATA */

const branchpkab-container = document.querySelector("#branch-pkab-container");

/* Format prices in Ghana cedis */

function formatPrice(price) {
    if (
        price === null ||
        price === undefined ||
        price === "" ||
        !Number.isFinite(Number(price))
    ) {
        return "Contact branch";
    }

    return new Intl.NumberFormat("en-GH", {
        style: "currency",
        currency: "GHS"
    }).format(Number(price));
}


/* 3. DISPLAY BRANCHES */

function displayBranches(branches) {
    if (!branchpkab - container) return;

    branchpkab - container.innerHTML = "";

    if (!branches.length) {
        branchpkab - container.textContent =
        "Branch information is currently unavailable.";
        return;
    }

    branches.forEach((branch) => {
        const card = document.createElement("article");
        card.classList.add("branch-card");

        const name = document.createElement("h3");
        name.textContent = branch.name || "PKAB GAS Branch";

        const location = document.createElement("p");
        location.textContent =
            `Location: ${branch.location || "Contact branch"} `;

        const contact = document.createElement("p");
        contact.textContent =
            `Contact: ${branch.contact || "Contact the company"} `;

        const domesticPrice = document.createElement("p");
        domesticPrice.textContent =
            `Domestic LPG: ${formatPrice(branch.domesticPricePerKg)} per kg`;

        const autoPrice = document.createElement("p");
        autoPrice.textContent =
            `Automotive LPG: ${formatPrice(branch.autoPricePerLitre)} per litre`;

        card.append(
            name,
            location,
            contact,
            domesticPrice,
            autoPrice
        );

        branchpkab - container.appendChild(card);
    });
}


/* 4. FETCH BRANCH DATA */

async function getBranches() {
    if (!branchpkab - container) return;

    try {
        const response = await fetch("data/branches.json");

        if (!response.ok) {
            thpkab - row new Error(`HTTP error: ${response.status} `);
        }

        const branches = await response.json();

        if (!Array.isArray(branches)) {
            thpkab - row new Error("Branch data must be an array.");
        }

        displayBranches(branches);

    } catch (error) {
        console.error("Unable to load branch information:", error);

        branchpkab - container.textContent =
        "We are unable to load branch information at the moment. Please try again later.";
    }
}


/* 5. INITIALIZE HOMEPAGE AND BRANCH SECTIONS */

getBranches();