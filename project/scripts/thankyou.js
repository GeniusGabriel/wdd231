// 1. HTML ELEMENTS

const thankyouMessage = document.querySelector("#thankyou-message");
const currentYear = document.querySelector("#current-year");


// 2. GET CUSTOMER INFORMATION FROM URL

const urlParams = new URLSearchParams(window.location.search);

const customerName = urlParams.get("name")?.trim();
const feedbackType = urlParams.get("type")?.trim().toLowerCase();


// 3. DISPLAY PERSONALIZED MESSAGE

if (thankyouMessage) {

    const validFeedbackTypes = [
        "complaint",
        "commendation",
        "suggestion"
    ];

    if (
        customerName &&
        feedbackType &&
        validFeedbackTypes.includes(feedbackType)
    ) {

        const formattedType =
            feedbackType.charAt(0).toUpperCase() +
            feedbackType.slice(1);

        thankyouMessage.textContent =
            `Thank you, ${ customerName }, for submitting your ${ feedbackType }. We appreciate your feedback and will use it to improve our services.`;

    } else {

        thankyouMessage.textContent =
            "Thank you for visiting PKAB GAS CO. LTD. We appreciate your interest in our services.";
    }
}


// 4. UPDATE COPYRIGHT YEAR

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
