import bellImg from '../imgs/bell.svg';
export { renderHome };

function renderHome() {
    const hero = document.createElement('div');
    const heroH1 = document.createElement('p');
    const heroP = document.createElement('p');
    const grid = document.createElement('div');

    hero.classList.add('hero-section');
    grid.classList.add('information-section');

    heroH1.textContent = "Rey's Pizza";
    heroP.textContent = 'Amazing Pizza for people with great taste.';

    hero.appendChild(heroH1);
    hero.appendChild(heroP);

    const gridCards = [
        { title: 'Great Service', text: 'We serve you like you matter.' },
        { title: 'Great Pizza', text: 'Our Pizza is the best in town!' },
        { title: 'Great Location', text: 'We are located near beautiful parks.' },
        { title: 'Great Drinks', text: 'We serve an assortment of high quality beverages.' },
        { title: 'Great Music', text: 'We always have music playing.' },
        { title: 'Great Times', text: 'You will remember how great your time was!' },
    ];

    gridCards.forEach( ({title, text}) => {
        const gridCard = createInfoCard({title, text}); 
        grid.appendChild(gridCard);
    });

    content.append(hero, grid);
}

function createInfoCard({ title, text }) {

    const card = document.createElement('div');
    card.classList.add('info-card-home');

    const top = document.createElement('div');
    const img = document.createElement('img');
    img.src = bellImg;
    img.classList.add('bell');
    top.appendChild(img);

    const bottom = document.createElement('div');
    const h2 = document.createElement('h2');
    h2.textContent = title;
    const p = document.createElement('p');
    p.textContent = text;
    bottom.append(h2, p);

    card.append(top, bottom);

    return card;
}