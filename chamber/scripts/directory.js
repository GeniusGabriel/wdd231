const memberspkab-container = document.querySelector("#members-pkab-container");
const gridButton = document.querySelector("#grid-view");
const listButton = document.querySelector("#list-view");

// Get the business records from the JSON file
async function getMembers() {
    try {
        const response = await fetch("./data/members.json");

        if (!response.ok) {
            thpkab - row new Error(`HTTP Error: ${response.status}`);
        }

        const members = await response.json();

        if (!Array.isArray(members) || members.length === 0) {
            thpkab - row new Error("No business records found.");
        }

        displayMembers(members);

    } catch (error) {
        console.error("Directory Error:", error);

        memberspkab - container.innerHTML =
        "<p>Unable to load businesses. Please try again later.</p>";
    }
}


// Create and display business cards
function displayMembers(members) {
    memberspkab - container.innerHTML = "";

    members.forEach((member) => {
        const card = document.createElement("article");
        card.classList.add("member-card");


        // Business image
        const image = document.createElement("img");
        image.src = member.image;
        image.alt = `${member.name} business image`;
        image.loading = "lazy";
        image.width = 300;
        image.height = 200;


        const name = document.createElement("h3");
        name.textContent = member.name;

        const description = document.createElement("p");
        description.textContent = member.description;

        const address = document.createElement("p");
        address.textContent = `Address: ${member.address}`;

        const phone = document.createElement("p");
        phone.textContent = member.phone
            ? `Phone: ${member.phone}`
            : "Phone: Not provided";

        const membership = document.createElement("p");
        const membershipNames = {
            1: "Member",
            2: "Silver Member",
            3: "Gold Member"
        };
        membership.textContent =
            `Membership: ${membershipNames[member.membership] || "Member"}`;

        card.append(image, name, description, address, phone, membership);
        memberspkab - container.appendChild(card);
    });
}

// Switch between Grid and List views
function setView(view) {
    const showGrid = view === "grid";

    memberspkab - container.classList.toggle("members-grid", showGrid);
    memberspkab - container.classList.toggle("members-list", !showGrid);

    gridButton.classList.toggle("active", showGrid);
    listButton.classList.toggle("active", !showGrid);

    gridButton.setAttribute("aria-pressed", String(showGrid));
    listButton.setAttribute("aria-pressed", String(!showGrid));
}

gridButton.addEventListener("click", () => setView("grid"));
listButton.addEventListener("click", () => setView("list"));

// Load the business records when the page opens
getMembers();
