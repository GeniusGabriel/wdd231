// ========================================
// PKAB GAS CO. LTD.
// SERVICES PAGE JAVASCRIPT
// ========================================

// HTML ELEMENTS
const branchSelect = document.querySelector("#branch-select");
const lpgType = document.querySelector("#lpg-type");
const quantityInput = document.querySelector("#quantity");
const quantityLabel = document.querySelector("#quantity-label");
const calculatorForm = document.querySelector("#calculator-form");
const resultContainer = document.querySelector("#calculation-result");

// STORE BRANCH DATA
let branches = [];

// ========================================
// CREATE PRICE PREVIEW ELEMENT
// ========================================

const pricePreview = document.createElement("p");
pricePreview.id = "branch-price-preview";
pricePreview.setAttribute("aria-live", "polite");
pricePreview.textContent = "Select a branch and LPG service to view the price.";

const serviceGroup = lpgType.closest(".form-group");

if (serviceGroup) {
    serviceGroup.insertAdjacentElement("afterend", pricePreview);
}

// ========================================
// FETCH BRANCH DATA
// ========================================

async function loadBranches() {
    try {
        const response = await fetch("data/branches.json");

        if (!response.ok) {
            throw new Error("Unable to load branch information.");
        }

        branches = await response.json();

        displayBranchOptions();
        displayBranches();
        updatePricePreview();

    } catch (error) {
        console.error("Branch loading error:", error);

        branchSelect.innerHTML = `
            <option value="">Unable to load branches</option>
        `;

        resultContainer.textContent =
            "Branch information could not be loaded. Please try again later.";

        pricePreview.textContent = "Branch prices are currently unavailable.";
    }
}

// ========================================
// DISPLAY BRANCH OPTIONS
// ========================================

function displayBranchOptions() {
    branchSelect.innerHTML = `
        <option value="">Choose a branch</option>
    `;

    branches.forEach((branch, index) => {
        const option = document.createElement("option");

        option.value = index;
        option.textContent = branch.name;

        branchSelect.appendChild(option);
    });
}

// ========================================
// UPDATE QUANTITY LABEL
// ========================================

function updateQuantityLabel() {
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

// ========================================
// DISPLAY SELECTED BRANCH PRICE
// ========================================

function updatePricePreview() {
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
        unitPrice = Number(selectedBranch.domesticPricePerKg);
        unit = "kg";

    } else {
        unitPrice = Number(selectedBranch.autoPricePerLitre);
        unit = "litre";
    }

    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
        pricePreview.textContent = "Price information is unavailable.";
        return;
    }

    pricePreview.textContent =
        `${selectedBranch.name} price: GH₵${unitPrice.toFixed(2)} per ${unit}.`;
}

// ========================================
// HANDLE SELECTION CHANGES
// ========================================

branchSelect.addEventListener("change", () => {
    updatePricePreview();
});

lpgType.addEventListener("change", () => {
    updateQuantityLabel();
    updatePricePreview();
});

// ========================================
// CALCULATE LPG COST
// ========================================

calculatorForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const branchIndex = branchSelect.value;
    const selectedType = lpgType.value;
    const quantity = Number(quantityInput.value);

    // VALIDATION
    if (branchIndex === "") {
        resultContainer.textContent = "Please select a branch.";
        branchSelect.focus();
        return;
    }

    if (!selectedType) {
        resultContainer.textContent = "Please select an LPG service.";
        lpgType.focus();
        return;
    }

    if (
        quantityInput.value.trim() === "" ||
        !Number.isFinite(quantity) ||
        quantity <= 0
    ) {
        resultContainer.textContent =
            "Please enter a quantity greater than zero.";
        quantityInput.focus();
        return;
    }

    const selectedBranch = branches[Number(branchIndex)];

    if (!selectedBranch) {
        resultContainer.textContent = "Please select a valid branch.";
        return;
    }

    let unitPrice;
    let unit;

    if (selectedType === "domestic") {
        unitPrice = Number(selectedBranch.domesticPricePerKg);
        unit = "kg";

    } else if (selectedType === "automotive") {
        unitPrice = Number(selectedBranch.autoPricePerLitre);
        unit = "litres";

    } else {
        resultContainer.textContent = "Please select a valid LPG service.";
        return;
    }

    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
        resultContainer.textContent =
            "The price for this service is currently unavailable.";
        return;
    }

    const totalCost = quantity * unitPrice;

    // DISPLAY RESULT
    resultContainer.innerHTML = `
        <h3>Estimated Refill Cost</h3>

        <p><strong>Branch:</strong> ${selectedBranch.name}</p>

        <p><strong>Service:</strong>
            ${selectedType === "domestic" ? "Domestic LPG" : "Automotive LPG"}
        </p>

        <p><strong>Quantity:</strong> ${quantity} ${unit}</p>

        <p><strong>Price per unit:</strong>
            GH₵${unitPrice.toFixed(2)}
        </p>

        <h2>GH₵${totalCost.toFixed(2)}</h2>

        <p>This is an estimate based on the selected branch's listed price.</p>
    `;

});

// ========================================
// INITIALIZE PAGE
// ========================================

loadBranches();
// ========================================
// DISPLAY BRANCH CARDS
// ========================================

function displayBranches() {
    const branchContainer = document.querySelector("#branch-container");

    if (!branchContainer) return;

    branchContainer.innerHTML = branches.map(branch => `
        <article class="branch-card">
            <h3>${branch.name}</h3>

            <p><strong>Location:</strong> ${branch.location}</p>

            <p><strong>Contact:</strong> ${branch.contact}</p>

            <div class="branch-prices">
                <p>
                    <strong>Domestic LPG:</strong>
                    GH₵${Number(branch.domesticPricePerKg).toFixed(2)} / kg
                </p>

                <p>
                    <strong>Automotive LPG:</strong>
                    GH₵${Number(branch.autoPricePerLitre).toFixed(2)} / litre
                </p>
            </div>
        </article>
    `).join("");
}