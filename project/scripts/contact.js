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


const plantInfo = {
    Anthurium: "Known for velvety, heart-shaped leaves with striking silver-white veins or glossy red spathes. They thrive in bright, indirect light, high humidity, and chunky, well-draining aroid soil.",
    Philodendron: "Versatile climbing and crawling tropicals ranging from trailing vines to velvety statement leaves. Easy to care for in medium-to-bright indirect light when watered once the top inch of soil dries.",
    Orchid: "Elegant epiphytic bloomers prized for long-lasting, colorful, and often fragrant flowers. Prefer bright, filtered light, good airflow, and coarse bark potting mix.",
    Alocasia: "Bold statement plants featuring textured, quilted, or matte arrow-shaped leaves with vivid venation. Love warm temperatures, consistent moisture, and bright indirect light.",
    Fern: "Lush, humidity-loving foliage plants with wavy or antler-shaped fronds. Ideal for shaded spots or bathrooms with indirect light and evenly moist soil."
};


const modal = document.querySelector('#plant-modal');
const modalTitle = document.querySelector('#modal-title');
const modalDescription = document.querySelector('#modal-description');
const closeModalBtn = document.querySelector('#close-modal');
const modalButtons = document.querySelectorAll('.modal-button');

if (modal && modalButtons.length > 0) {
    modalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const plantName = button.getAttribute('data-plant');
            modalTitle.textContent = plantName;
            modalDescription.textContent = plantInfo[plantName] || "Information coming soon.";
            modal.showModal();
        });
    });

    closeModalBtn.addEventListener('click', () => {
        modal.close();
    });

    modal.addEventListener('click', (event) => {
        const rect = modal.getBoundingClientRect();
        const isInDialog = (
            rect.top <= event.clientY &&
            event.clientY <= rect.top + rect.height &&
            rect.left <= event.clientX &&
            event.clientX <= rect.left + rect.width
        );
        if (!isInDialog) {
            modal.close();
        }
    });
}