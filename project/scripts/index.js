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

// Selection html const
const currentTemp = document.querySelector('#current-temp');
const weatherIcon = document.querySelector('#weather-icon');
const captionDesc = document.querySelector('figcaption');

//Orlando FL coordinates and API setup
const lat = '28.53';
const lon = '-81.20'
const unit = 'imperial';
const apiKey = `3c1f4ca0ce7f6c8c4ef28090b33c211d`;
const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${unit}`;

//Get today's weather
async function getTodayWeather() {
    try {
        const response = await fetch(currentWeatherUrl);
        if (response.ok) {
            const data = await response.json();
            showWeather(data);
        } else {
            throw new Error(await response.text());
        }
    } catch (error) {
        console.error("Weather error:", error);
    }
}

function showWeather(data) {
    currentTemp.innerHTML = `${Math.round(data.main.temp)}&deg;F`;

    const iconSrc = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
    const description = data.weather[0].description;

    weatherIcon.setAttribute('src', iconSrc);
    weatherIcon.setAttribute('alt', description);
    weatherIcon.classList.remove('hidden-icon');

    captionDesc.textContent = description;
}

//Spotlight
import { plants } from '../data/plants.mjs';

const spotlightInformation = document.querySelector('#spotlight');

function showSpotlight(plants) {
    const randomIndex = Math.floor(Math.random() * plants.length);
    const plant = plants[randomIndex];

    spotlightInformation.innerHTML = '';

    const card = document.createElement('section');
    const name = document.createElement('h3');
    const type = document.createElement('p');
    const image = document.createElement('img');

    card.classList.add('spot');

    name.textContent = plant.name;
    type.innerHTML = `<strong>Type:</strong> ${plant.type}`;

    image.src = `images/${plant.image}`;
    image.alt = `${plant.name}`;
    image.loading = 'lazy';

    card.appendChild(name);
    card.appendChild(type);
    card.appendChild(image);

    spotlightInformation.appendChild(card);
}

//Visit message
const visitMessage = document.querySelector("#visit-message");
const lastVisit = localStorage.getItem("lastVisit");
const today = Date.now();
const dayInMs = 1000 * 60 * 60 * 24;

if (!lastVisit) {
    visitMessage.innerText = "Welcome! Let us know if you have any questions.";
} else {
    const daysPassed = Math.floor((today - Number(lastVisit)) / dayInMs);

    if (daysPassed < 1) {
        visitMessage.innerText = "Back so soon! Awesome!";
    } else if (daysPassed === 1) {
        visitMessage.innerText = "You last visited 1 day ago.";
    } else {
        visitMessage.innerText = `You last visited ${daysPassed} days ago.`;
    }
}

localStorage.setItem("lastVisit", today);
showSpotlight(plants);
getTodayWeather()