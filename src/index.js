import './styles.css';
import { renderHome } from './home.js';
import { renderMenu } from './menu.js';
import { renderContact } from './contact.js';

// RESTAURANT HEADER

const restaurantHeader = document.querySelector('header');
restaurantHeader.classList.add('site-header');

// NAV & BUTTONS

const restaurantNav = document.querySelector('nav'); // remove?

const restaurantHomeBtn = document.getElementById('home');
const restaurantMenuBtn = document.getElementById('menu');
const restaurantContactBtn = document.getElementById('contact');

// CONTENT 

const restaurantContent = document.getElementById('content');

// PAGE LOAD LOGIC

function clearContent(parent) {
    while (parent.firstChild) {
        parent.removeChild(parent.firstChild);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    clearContent(restaurantContent);
    renderHome();
});

restaurantHomeBtn.addEventListener('click', () => {
    clearContent(restaurantContent);
    renderHome();
});

restaurantMenuBtn.addEventListener('click', () => {
    clearContent(restaurantContent);
    renderMenu();
});

restaurantContactBtn.addEventListener('click', () => {
    clearContent(restaurantContent);
    renderContact(); 
});

// ADD OTHER CLICK LISTENERS
// DESIGN PAGE LAYOUT FOR OTHER PAGES
// TURN MODULE SUB COMPONENTS INTO LARGER RENDER FUNCTIONS, EXPORT THOSE INSTEAD