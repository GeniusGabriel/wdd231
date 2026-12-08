// 1. HTML ELEMENTS
// ==========================================

const branchSelect = document.querySelector("#branch-select");
const lpgType = document.querySelector("#lpg-type");
const quantityInput = document.querySelector("#quantity");
const quantityLabel = document.querySelector("#quantity-label");
const calculatorForm = document.querySelector("#calculator-form");

const calculationResult = document.querySelector("#calculation-result");
const branchContainer = document.querySelector("#branch-container");


// ==========================================
// 2. STORE BRANCH DATA
// ==========================================

let branches = [];


// ==========================================
// 3. CREATE PRICE PREVIEW ELEMENT
// ==========================================

const pricePreview = document.createElement("p");

pricePreview.id = "branch-price-preview";
pricePreview.setAttribute("aria-live", "polite");

pricePreview.textContent =
    "Select a branch and LPG service to view the price.";

const serviceGroup = lpgType?.closest(".form-group");

if (serviceGroup) {
    serviceGroup.insertAdjacentElement("afterend", pricePreview);
}


// ==========================================
// 4. FORMAT GHANA CEDI PRICES
// ==========================================

function formatPrice(price) {
    const numericPrice = Number(price);

    if (
        price === null ||
        price === undefined ||
        price === "" ||
        !Number.isFinite(numericPrice) ||
        numericPrice <= 0
    ) {
        return "Price unavailable";
    }

    return new Intl.NumberFormat("en-GH", {
        style: "currency",
        currency: "GHS"
    }).format(numericPrice);
}


// ==========================================
// 5. FETCH BRANCH DATA
// ==========================================

async function loadBranches() {
    try {
        const response = await fetch("data/branches.json");

        if (!response.ok) {
            throw new Error(`HTTP error: ${ response.status } `);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Branch data must be an array.");
        }

        branches = data;

        displayBranchOptions();
        displayBranches();
        updatePricePreview();

    } catch (error) {
        console.error("Branch loading error:", error);

        if (branchSelect) {
            branchSelect.innerHTML =
                '<option value="">Unable to load branches</option>';
        }

        if (calculationResult) {
            calculationResult.textContent =
                "Branch information could not be loaded. Please try again later.";
        }

        if (pricePreview) {
            pricePreview.textContent =
                "Branch prices are currently unavailable.";
        }

        if (branchContainer) {
            branchContainer.textContent =
                "Branch information is currently unavailable.";
        }
    }
}


// ==========================================
// 6. DISPLAY BRANCH OPTIONS
// ==========================================

function displayBranchOptions() {
    if (!branchSelect) return;

    branchSelect.innerHTML =
        '<option value="">Choose a branch</option>';

    branches.forEach((branch, index) => {
        const option = document.createElement("option");

        option.value = index;
        option.textContent = branch.name || `Branch ${ index + 1 } `;

        branchSelect.appendChild(option);
    });
}


// ==========================================
// 7. DISPLAY BRANCH CARDS
// ==========================================

function displayBranches() {
    if (!branchContainer) return;

    branchContainer.innerHTML = "";

    if (branches.length === 0) {
        branchContainer.textContent =
            "Branch information is currently unavailable.";
        return;
    }

    branches.forEach((branch) => {
        const card = document.createElement("article");
        card.classList.add("branch-card");

        const name = document.createElement("h3");
        name.textContent = branch.name || "PKAB GAS Branch";

        const location = document.createElement("p");
        const locationLabel = document.createElement("strong");

        locationLabel.textContent = "Location: ";
        location.append(
            locationLabel,
            document.createTextNode(branch.location || "Contact branch")
        );

        const contact = document.createElement("p");
        const contactLabel = document.createElement("strong");

        contactLabel.textContent = "Contact: ";
        contact.append(
            contactLabel,
            document.createTextNode(branch.contact || "Contact the company")
        );

        const prices = document.createElement("div");
        prices.classList.add("branch-prices");

        const domestic = document.createElement("p");
        domestic.textContent =
            `Domestic LPG: ${ formatPrice(branch.domesticPricePerKg) } / kg`;

const automotive = document.createElement("p");
automotive.textContent =
    `Automotive LPG: ${formatPrice(branch.autoPricePerLitre)} / litre`;

prices.append(domestic, automotive);

card.append(name, location, contact, prices);

branchContainer.appendChild(card);
    });
}


// ==========================================
// 8. UPDATE QUANTITY LABEL
// ==========================================

function updateQuantityLabel() {
    if (!lpgType || !quantityLabel || !quantityInput) return;

    if (lpgType.value === "domestic") {
        quantityLabel.textContent = "Quantity (Kilograms)";
        quantityInput.placeholder = "Enter quantity in kg";

    } else if (lpgType.value === "automotive") {
        quantityLabel.textContent = "Quantity (Litres)";
        quantityInput.placeholder = "Enter quantity in litres";

    } else {
        quantityLabel.textContent = "Enter Quantity";
        quantityInput.placeholder = "Enter quantity";
    }
}


// ==========================================
// 9. UPDATE SELECTED BRANCH PRICE
// ==========================================

function updatePricePreview() {
    if (!branchSelect || !lpgType || !pricePreview) return;

    const branchIndex = branchSelect.value;
    const selectedType = lpgType.value;

    if (branchIndex === "" || !selectedType) {
        pricePreview.textContent =
            "Select a branch and LPG service to view the price.";
        return;
    }

    const selectedBranch = branches[Number(branchIndex)];

    if (!selectedBranch) {
        pricePreview.textContent = "Please select a valid branch.";
        return;
    }

    let unitPrice;
    let unit;

    if (selectedType === "domestic") {
        unitPrice = selectedBranch.domesticPricePerKg;
        unit = "kg";

    } else if (selectedType === "automotive") {
        unitPrice = selectedBranch.autoPricePerLitre;
        unit = "litre";

    } else {
        pricePreview.textContent =
            "Please select a valid LPG service.";
        return;
    }

    const numericPrice = Number(unitPrice);

    if (
        unitPrice === null ||
        unitPrice === undefined ||
        unitPrice === "" ||
        !Number.isFinite(numericPrice) ||
        numericPrice <= 0
    ) {
        pricePreview.textContent =
            "Price information is currently unavailable.";
        return;
    }

    pricePreview.textContent =
        `${selectedBranch.name} price: ${formatPrice(numericPrice)} per ${unit}.`;
}


// ==========================================
// 10. HANDLE SELECTION CHANGES
// ==========================================

if (branchSelect) {
    branchSelect.addEventListener("change", updatePricePreview);
}

if (lpgType) {
    lpgType.addEventListener("change", () => {
        updateQuantityLabel();
        updatePricePreview();
    });
}


// ==========================================
// 11. CALCULATE LPG COST
// ==========================================

if (calculatorForm) {
    calculatorForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (
            !branchSelect ||
            !lpgType ||
            !quantityInput ||
            !calculationResult
        ) {
            return;
        }

        const branchIndex = branchSelect.value;
        const selectedType = lpgType.value;
        const quantity = Number(quantityInput.value);

        // Validate branch selection

        if (branchIndex === "") {
            calculationResult.textContent =
                "Please select a branch.";

            branchSelect.focus();
            return;
        }

        // Validate LPG service

        if (
            selectedType !== "domestic" &&
            selectedType !== "automotive"
        ) {
            calculationResult.textContent =
                "Please select a valid LPG service.";

            lpgType.focus();
            return;
        }

        // Validate quantity

        if (
            quantityInput.value.trim() === "" ||
            !Number.isFinite(quantity) ||
            quantity <= 0
        ) {
            calculationResult.textContent =
                "Please enter a quantity greater than zero.";

            quantityInput.focus();
            return;
        }

        // Retrieve selected branch

        const selectedBranch = branches[Number(branchIndex)];

        if (!selectedBranch) {
            calculationResult.textContent =
                "Please select a valid branch.";
            return;
        }

        // Determine unit price

        let unitPrice;
        let unit;
        let serviceName;

        if (selectedType === "domestic") {
            unitPrice = Number(selectedBranch.domesticPricePerKg);
            unit = "kg";
            serviceName = "Domestic LPG";

        } else {
            unitPrice = Number(selectedBranch.autoPricePerLitre);
            unit = "litres";
            serviceName = "Automotive LPG";
        }

        // Validate price

        if (
            !Number.isFinite(unitPrice) ||
            unitPrice <= 0
        ) {
            calculationResult.textContent =
                "The price for this service is currently unavailable.";
            return;
        }

        // Calculate total

        const totalCost = quantity * unitPrice;

        // Display result

        calculationResult.innerHTML = "";

        const heading = document.createElement("h3");
        heading.textContent = "Estimated Refill Cost";

        const branch = document.createElement("p");
        branch.textContent = `Branch: ${selectedBranch.name}`;

        const service = document.createElement("p");
        service.textContent = `Service: ${serviceName}`;

        const amount = document.createElement("p");
        amount.textContent = `Quantity: ${quantity} ${unit}`;

        const price = document.createElement("p");
        price.textContent =
            `Price per unit: ${formatPrice(unitPrice)}`;

        const total = document.createElement("h2");
        total.textContent = formatPrice(totalCost);

        const note = document.createElement("p");
        note.textContent =
            "This is an estimate based on the selected branch's listed price.";

        calculationResult.append(
            heading,
            branch,
            service,
            amount,
            price,
            total,
            note
        );
    });
}


// ==========================================
// 12. INITIALIZE PAGE
// ==========================================

updateQuantityLabel();
loadBranches();