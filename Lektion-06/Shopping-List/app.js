// Rekommenderat är att ta in alla referenser till
// de element som vi vill manipulera med JavaScript...

// Hämta in en referens till det enda formulär vi har i applikationen
const form = document.querySelector('form');
const input = document.querySelector('#item-input');
const groceryList = document.querySelector('.items')
const clearButton = document.querySelector('#clear');
const saveButton = document.querySelector('form > button');

let isInEditMode = false;

function initApp(){
    
}

function handleAddGrocery(e){
    e.preventDefault();
    const grocery = input.value;
    
    // if(grocery){}
    if(grocery.length > 0){

        // Är vi i redigeringsläga?
        if(isInEditMode){
            const groceryToUpdate = groceryList.querySelector('.edit-mode');
            groceryToUpdate.classList.remove('.edit-mode');
            groceryToUpdate.remove();
            isInEditMode = false;
        }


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

        saveButton.innerHTML = '<ion-icon name="add-circle-outline"></ion-icon> Lägg till';
        saveButton.classList.remove('btn-edit');
        saveButton.classList.add('btn');
    }
}

function handleClearGroceryList(){
    // groceryList.innerHTML = '';
    while(groceryList.firstChild){
        groceryList.removeChild(groceryList.firstChild);
    }
}

function handleGroceryItem(e){
    // console.log(e);
    // console.log(e.target.parentElement);

    if(e.target.parentElement.classList.contains('btn-delete')){
        e.target.parentElement.parentElement.remove();
    }else{
        // Aktivera redigeringsläge på applikationen...
        isInEditMode = true;
        input.value = e.target.textContent
        // Lägg till på aktuell li element en fejk klass.
        e.target.classList.add('edit-mode');
        // Ändra css klassen för knappen "Lägg till"
        saveButton.classList.add('btn-edit');
        // Ändra texten på knappen till "Uppdatera"
        // och lägg till rätt ikon...
        saveButton.innerHTML = '<ion-icon name="create-outline"></ion-icon> Uppdatera'
    }
}

// Koppla händelser till funktionalitet
document.addEventListener('DOMContentLoaded', initApp);
form.addEventListener('submit', handleAddGrocery);
clearButton.addEventListener('click',handleClearGroceryList);
groceryList.addEventListener('click', handleGroceryItem)