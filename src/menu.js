import pizzaImg from '../imgs/slice.svg';
import drinkImg from '../imgs/drink.svg';
export { renderMenu };

function renderMenu() {

    const grid = document.createElement('div'); 
    grid.classList.add('menu');
    const gridCard = [
        {image: 'pizza', title: 'Cheese Pizza', text: 'A slice of regular cheese pizza. Comes in small, medium, or large', price: '$3'},
        {image: 'pizza', title: 'Pepperoni Pizza', text: 'A slice of pepperoni pizza. Comes in small, medium, or large.', price: '$4'},
        {image: 'drink', title: 'Water', text: 'A simple glass of water.', price: 'FREE'},
        {image: 'drink', title: 'Soda', text: 'A can of soda of your choosing.', price: '$2'},
    ];

    gridCard.forEach( ({image, title, text, price}) => {
        const element = createMenuCard({image, title, text, price});
        grid.appendChild(element);  
    });

    content.appendChild(grid);
}

function createMenuCard({image, title, text, price}) {
    const card = document.createElement('div');
    card.classList.add('menu-item');

    const img = document.createElement('img'); 
    const h2 = document.createElement('h2');
    const p1 = document.createElement('p');
    const p2 = document.createElement('p');

    img.classList.add('icon'); 
    h2.textContent = title;
    p1.textContent = text;
    p2.textContent = price; 

    if (image === 'pizza') {
        img.src = pizzaImg;
    } else if (image === 'drink') {
        img.src = drinkImg;
    }
    
    card.append(img, h2, p1, p2);

    return card;
}; 