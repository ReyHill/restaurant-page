export { renderContact };

function renderContact() {
    const container = document.createElement('div'); 
    const h1 = document.createElement('h1'); 
    const p = document.createElement('p'); 

    h1.textContent = 'Contact Us'; 
    p.textContent = 'You can contact us at 123-456-7890 or at abc@email.com';

    container.append(h1, p);

    content.appendChild(container);
}