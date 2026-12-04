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

//plants data display
import { plants } from '../data/plants.mjs'
console.log(plants)

const showHere = document.querySelector("#allplants")

function displayItems(plants) {
    plants.forEach((x) => {
        const thecard = document.createElement('div')

        const thephoto = document.createElement('img')
        thephoto.src = `images/${x.image}`
        thephoto.alt = x.name
        thephoto.width = 300
        thephoto.height = 300
        thephoto.loading = 'lazy'

        thecard.appendChild(thephoto)

        const thetitle = document.createElement('h2')
        thetitle.innerText = x.name
        thecard.appendChild(thetitle)

        const thedescription = document.createElement('p')
        thedescription.innerText = x.description
        thecard.appendChild(thedescription)

        showHere.appendChild(thecard)
    })
}

displayItems(plants)
