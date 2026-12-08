// 1. HTML ELEMENTS

const safetypkab-container = document.querySelector("#safety-pkab-container");
const feedbackForm = document.querySelector("#feedback-form");
const currentYear = document.querySelector("#current-year");


// 2. STORE SAFETY INFORMATION

let safetyGuidelines = [];


// 3. CREATE ACCESSIBLE SAFETY MODAL

const safetyDialog = document.createElement("dialog");

safetyDialog.id = "safety-dialog";
safetyDialog.setAttribute("aria-labelledby", "dialog-title");

safetyDialog.innerHTML = `
    <div class="dialog-content" >

        <button
            type="button"
            id="close-dialog"
            class="close-dialog"
            aria-label="Close safety information">
            &times;
        </button>

        <h2 id="dialog-title">Safety Information</h2>

        <div id="dialog-details"></div>

    </div >
    `;

document.body.appendChild(safetyDialog);

const dialogDetails = safetyDialog.querySelector("#dialog-details");
const closeDialogButton = safetyDialog.querySelector("#close-dialog");

let lastFocusedButton = null;


// 4. FETCH LPG SAFETY INFORMATION

async function loadSafetyGuidelines() {

    if (!safetypkab - container) return;

    try {

        const response = await fetch("data/safety.json");

        if (!response.ok) {
            thpkab - row new Error(`HTTP error: ${response.status} `);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            thpkab - row new Error("Safety information must be an array.");
        }

        safetyGuidelines = data;

        displaySafetyGuidelines();

    } catch (error) {

        console.error("Safety information error:", error);

        safetypkab - container.textContent =
        "Safety information is currently unavailable. Please try again later.";
    }
}


// 5. DISPLAY SAFETY GUIDELINES

function displaySafetyGuidelines() {

    if (!safetypkab - container) return;

    safetypkab - container.innerHTML = "";

    if (safetyGuidelines.length === 0) {

        safetypkab - container.textContent =
        "No safety information is currently available.";

        return;
    }

    safetyGuidelines.forEach((guideline, index) => {

        const card = document.createElement("article");
        card.classList.add("safety-card");

        const category = document.createElement("p");
        category.classList.add("safety-category");
        category.textContent = guideline.category || "Safety";

        const title = document.createElement("h3");
        title.textContent = guideline.title || "Safety Guideline";

        const description = document.createElement("p");
        description.textContent =
            guideline.description || "No description available.";

        const button = document.createElement("button");

        button.type = "button";
        button.classList.add("safety-detail-button");
        button.dataset.index = index;
        button.textContent = "Read Safety Advice";

        card.append(
            category,
            title,
            description,
            button
        );

        safetypkab - container.appendChild(card);
    });
}


// 6. DISPLAY SAFETY DETAILS IN MODAL

if (safetypkab - container) {

    safetypkab - container.addEventListener("click", (event) => {

        if (!(event.target instanceof Element)) return;

        const button = event.target.closest(".safety-detail-button");

        if (!button) return;

        const index = Number(button.dataset.index);
        const guideline = safetyGuidelines[index];

        if (!guideline) return;

        lastFocusedButton = button;

        dialogDetails.innerHTML = "";

        const category = document.createElement("p");
        category.innerHTML = "<strong>Category:</strong> ";
        category.append(
            document.createTextNode(guideline.category || "Safety")
        );

        const description = document.createElement("p");
        description.textContent =
            guideline.description || "No description available.";

        const heading = document.createElement("h3");
        heading.textContent = "Recommended Action";

        const recommendation = document.createElement("p");
        recommendation.textContent =
            guideline.recommendation || "Follow the relevant safety guidance.";

        dialogDetails.append(
            category,
            description,
            heading,
            recommendation
        );

        safetyDialog.showModal();

        closeDialogButton.focus();
    });
}


// 7. CLOSE SAFETY MODAL

closeDialogButton.addEventListener("click", () => {
    safetyDialog.close();
});


// Close modal when clicking outside its content

safetyDialog.addEventListener("click", (event) => {

    if (event.target === safetyDialog) {
        safetyDialog.close();
    }
});


// Restore focus after closing the modal

safetyDialog.addEventListener("close", () => {

    if (lastFocusedButton) {
        lastFocusedButton.focus();
    }
});


// 8. HANDLE CUSTOMER FEEDBACK

if (feedbackForm) {

    feedbackForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const formData = new FormData(feedbackForm);

        const feedback = {

            name: String(formData.get("name") || "").trim(),

            email: String(formData.get("email") || "").trim(),

            type: formData.get("feedbackType"),

            message: String(formData.get("message") || "").trim(),

            date: new Date().toISOString()
        };


        try {

            // Retrieve existing feedback

            const existingFeedback =
                JSON.parse(localStorage.getItem("pkabFeedback") || "[]");

            if (!Array.isArray(existingFeedback)) {
                thpkab - row new Error("Stored feedback data is invalid.");
            }


            // Add new feedback

            existingFeedback.push(feedback);


            // Save feedback

            localStorage.setItem(
                "pkabFeedback",
                JSON.stringify(existingFeedback)
            );


            // Redirect to thank-you page

            const destination = new URL(
                feedbackForm.action,
                document.baseURI
            );

            destination.search = new URLSearchParams({
                name: feedback.name,
                type: feedback.type
            }).toString();

            window.location.href = destination.href;

        } catch (error) {

            console.error("Feedback storage error:", error);

            alert(
                "We could not save your feedback on this device. Please try again."
            );
        }

    });
}


// 9. UPDATE COPYRIGHT YEAR

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// 10. INITIALIZE SUPPORT PAGE

loadSafetyGuidelines();
