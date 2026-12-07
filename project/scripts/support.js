// ========================================
// PKAB GAS CO. LTD.
// CUSTOMER SUPPORT PAGE JAVASCRIPT
// ========================================

// HTML ELEMENTS
const safetyContainer = document.querySelector("#safety-container");
const feedbackForm = document.querySelector("#feedback-form");
const currentYear = document.querySelector("#current-year");

// STORE SAFETY INFORMATION
let safetyGuidelines = [];

// ========================================
// 1. FETCH LPG SAFETY INFORMATION
// ========================================

async function loadSafetyGuidelines() {
    try {
        const response = await fetch("data/safety.json");

        if (!response.ok) {
            throw new Error("Unable to load safety information.");
        }

        safetyGuidelines = await response.json();

        displaySafetyGuidelines();

    } catch (error) {
        console.error("Safety information error:", error);

        safetyContainer.textContent =
            "Safety information is currently unavailable. Please try again later.";
    }
}

// ========================================
// 2. DISPLAY SAFETY GUIDELINES
// ========================================

function displaySafetyGuidelines() {

    safetyContainer.innerHTML = "";

    safetyGuidelines.forEach((guideline, index) => {

        const card = document.createElement("article");
        card.classList.add("safety-card");

        card.innerHTML = `
            <p class="safety-category">${guideline.category}</p>

            <h3>${guideline.title}</h3>

            <p>${guideline.description}</p>

            <button
                type="button"
                class="safety-detail-button"
                data-index="${index}">
                Read Safety Advice
            </button>
        `;

        safetyContainer.appendChild(card);
    });
}

// ========================================
// 3. CREATE ACCESSIBLE SAFETY MODAL
// ========================================

const safetyDialog = document.createElement("dialog");
safetyDialog.id = "safety-dialog";
safetyDialog.setAttribute("aria-labelledby", "dialog-title");

safetyDialog.innerHTML = `
    <div class="dialog-content">
        <button
            type="button"
            id="close-dialog"
            class="close-dialog"
            aria-label="Close safety information">
            &times;
        </button>

        <h2 id="dialog-title">Safety Information</h2>

        <div id="dialog-details"></div>
    </div>
`;

document.body.appendChild(safetyDialog);

const dialogDetails = safetyDialog.querySelector("#dialog-details");
const closeDialogButton = safetyDialog.querySelector("#close-dialog");

// Open modal when a safety card button is clicked
safetyContainer.addEventListener("click", (event) => {

    const button = event.target.closest(".safety-detail-button");

    if (!button) return;

    const index = Number(button.dataset.index);
    const guideline = safetyGuidelines[index];

    if (!guideline) return;

    dialogDetails.innerHTML = `
        <p><strong>Category:</strong> ${guideline.category}</p>

        <p>${guideline.description}</p>

        <h3>Recommended Action</h3>

        <p>${guideline.recommendation}</p>
    `;

    safetyDialog.showModal();
    closeDialogButton.focus();
});

// Close modal using close button
closeDialogButton.addEventListener("click", () => {
    safetyDialog.close();
});

// Close modal when clicking outside its content
safetyDialog.addEventListener("click", (event) => {

    if (event.target === safetyDialog) {
        safetyDialog.close();
    }
});

// ========================================
// 4. HANDLE CUSTOMER FEEDBACK
// ========================================

feedbackForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const formData = new FormData(feedbackForm);

    const feedback = {
        name: formData.get("name").trim(),
        email: formData.get("email").trim(),
        type: formData.get("feedbackType"),
        message: formData.get("message").trim(),
        date: new Date().toISOString()
    };

    // Retrieve existing feedback
    const savedFeedback =
        JSON.parse(localStorage.getItem("pkabFeedback")) || [];

    // Add new feedback
    savedFeedback.push(feedback);

    // Save feedback
    localStorage.setItem(
        "pkabFeedback",
        JSON.stringify(savedFeedback)
    );

    // Continue to the form-action page
    const destination = new URL(feedbackForm.action);

    destination.search = new URLSearchParams({
        name: feedback.name,
        type: feedback.type
    }).toString();

    window.location.href = destination.href;
});

// ========================================
// 5. UPDATE COPYRIGHT YEAR
// ========================================

currentYear.textContent = new Date().getFullYear();

// ========================================
// 6. INITIALIZE SUPPORT PAGE
// ========================================

loadSafetyGuidelines();