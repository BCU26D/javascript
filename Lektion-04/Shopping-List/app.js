// Rekommenderat är att ta in alla referenser till
// de element som vi vill manipulera med JavaScript...

// Hämta in en referens till det enda formulär vi har i applikationen
const form = document.querySelector('form');
const input = document.querySelector('#item-input');
const groceryList = document.querySelector('.items')

function initApp(){}

function handleAddGrocery(e){
    e.preventDefault();
    const grocery = input.value;
    
    // if(grocery){}
    if(grocery.length > 0){
        // Skapa ett li element
        const li = document.createElement('li');
        // Lägg till texten ifrån textrutan i li elementet
        li.textContent = grocery;

        // Skapa en knapp och lägga den som ett barn till li element...
        const deleteButton = document.createElement('button');
        deleteButton.classList.add('btn-delete');

        // Skapa en ikon och placera den i knappen som ett barn
        const icon = document.createElement('ion-icon');
        // Sätt attributet name till värdet trash-bin-outline
        // allt enligt dokumentationen för ionicons...
        icon.setAttribute('name','trash-bin-outline')

        // Lägg till ikonen till knappen
        deleteButton.appendChild(icon);

        // Lägg till knappen till li elementet...
        li.appendChild(deleteButton);
        // Placera li elementet i groceryList(ul)
        groceryList.appendChild(li);
        // Töm input elementet
        input.value = '';
    }
}

// Koppla händelser till funktionalitet
document.addEventListener('DOMContentLoaded', initApp)
form.addEventListener('submit', handleAddGrocery)