// ========================================
// PKAB GAS CO. LTD.
// THANK YOU PAGE JAVASCRIPT
// ========================================

// HTML ELEMENTS
const thankyouMessage = document.querySelector("#thankyou-message");
const currentYear = document.querySelector("#current-year");

// ========================================
// 1. GET CUSTOMER INFORMATION FROM URL
// ========================================

const urlParams = new URLSearchParams(window.location.search);

const customerName = urlParams.get("name");
const feedbackType = urlParams.get("type");

// ========================================
// 2. DISPLAY PERSONALIZED MESSAGE
// ========================================

if (customerName && feedbackType) {

    const formattedType =
        feedbackType.charAt(0).toUpperCase() + feedbackType.slice(1);

    thankyouMessage.textContent =
        `Thank you, ${customerName}, for submitting your ${formattedType.toLowerCase()}. We appreciate your feedback and will use it to improve our services.`;

} else {

    thankyouMessage.textContent =
        "Thank you for visiting PKAB GAS CO. LTD. We appreciate your interest in our services.";
}

// ========================================
// 3. UPDATE COPYRIGHT YEAR
// ========================================

currentYear.textContent = new Date().getFullYear();