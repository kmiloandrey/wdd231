// last modified time for footer
document.getElementById("currentyear").innerHTML = new Date().getFullYear();
document.getElementById("lastModified").innerHTML = `Last Modified: ${document.lastModified}`;

// Mobile menu toggle
const menuButton = document.querySelector('#menu-button');
const navMenu = document.querySelector('#navigation');

if (menuButton && navMenu) {
    menuButton.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const isOpen = navMenu.classList.contains('open');
        menuButton.textContent = isOpen ? '✕' : '☰';
        menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open Menu');
        menuButton.setAttribute('aria-expanded', isOpen);
    })
}

const resultsContainer = document.getElementById("results");

if (resultsContainer) {
    const params = new URLSearchParams(window.location.search);

    const firstName = params.get("fname") || "Not provided";
    const lastName = params.get("lname") || "Not provided";
    const email = params.get("email") || "Not provided";

    // getAll() collects all selected checkboxes into an array
    const selectedPlants = params.getAll("plant");
    const plantsDisplay = selectedPlants.length > 0 ? selectedPlants.join(", ") : "None selected";

    const comments = params.get("comments") || "No comments provided";

    resultsContainer.innerHTML = `
        <p><strong>First Name:</strong> ${firstName}</p>
        <p><strong>Last Name:</strong> ${lastName}</p>
        <p><strong>Email Address:</strong> ${email}</p>
        <p><strong>Plants of Interest:</strong> ${plantsDisplay}</p>
        <p><strong>Comments:</strong> ${comments}</p>
    `;
}