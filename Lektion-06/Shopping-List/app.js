// Rekommenderat är att ta in alla referenser till
// de element som vi vill manipulera med JavaScript...

// Hämta in en referens till det enda formulär vi har i applikationen
const form = document.querySelector('form');
const input = document.querySelector('#item-input');
const groceryList = document.querySelector('.items');
const clearButton = document.querySelector('#clear');
const saveButton = document.querySelector('form > button');
const filterInput = document.querySelector('#filter');

let isInEditMode = false;

function initApp() {
  // Hämta in våra varor ifrån localStorage...
  // JSON.parse läser in vår textsträng och gör om den till en JavaScript Array...
  const groceries = getFromStorage('groceries');

  groceries.forEach((grocery) => {
    const li = createGroceryItem(grocery);
    groceryList.appendChild(li);
  });
}

function handleAddGrocery(e) {
  e.preventDefault();
  const grocery = input.value;

  // if(grocery){}
  if (grocery.length > 0) {
    // Är vi i redigeringsläga?
    if (isInEditMode) {
      const groceryToUpdate = groceryList.querySelector('.edit-mode');
      groceryToUpdate.classList.remove('.edit-mode');
      groceryToUpdate.remove();
      isInEditMode = false;
    }

    const li = createGroceryItem(grocery);
    groceryList.appendChild(li);
    // Töm input elementet
    input.value = '';

    saveButton.innerHTML =
      '<ion-icon name="add-circle-outline"></ion-icon> Lägg till';
    saveButton.classList.remove('btn-edit');
    saveButton.classList.add('btn');

    addToStorage(grocery, 'groceries');
  }
}

function handleClearGroceryList() {
  while (groceryList.firstChild) {
    groceryList.removeChild(groceryList.firstChild);
  }

  // Ta bort nyckeln groceries i localStorage...
  clearStorage('groceries');
}

function handleGroceryItem(e) {
  if (e.target.parentElement.classList.contains('btn-delete')) {
    e.target.parentElement.parentElement.remove();

    removeFromStorage(
      e.target.parentElement.parentElement.innerText,
      'groceries',
    );

    if (groceryList.children.length === 0) {
      clearStorage('groceries');
    }
  } else {
    // Aktivera redigeringsläge på applikationen...
    isInEditMode = true;
    input.value = e.target.textContent;
    // Lägg till på aktuell li element en fejk klass.
    e.target.classList.add('edit-mode');
    // Ändra css klassen för knappen "Lägg till"
    saveButton.classList.add('btn-edit');
    // Ändra texten på knappen till "Uppdatera"
    // och lägg till rätt ikon...
    saveButton.innerHTML =
      '<ion-icon name="create-outline"></ion-icon> Uppdatera';
  }
}

function handleFilterGroceries(e) {
  const filterValue = e.target.value.toLowerCase();
  // 1. Hämta in alla varor ur listan (li elementen)
  const groceries = document.querySelectorAll('li');

  console.log(groceries);
  // 2. loopa igenom listan
  for (let item of groceries) {
    // 3. Hämta ut textinnehållet ifrån vårt li element
    const groceryName = item.firstChild.textContent.toLowerCase();

    // kontrollera om filtervärdet finns i namnet
    // på varan. Innehållet namnet sökvärdet.
    if (groceryName.indexOf(filterValue) != -1) {
      // Om ja, visa de som matchar
      item.style.display = 'flex';
    } else {
      //   Annars göm de som inte matchar
      item.style.display = 'none';
    }
  }
}

// Koppla händelser till funktionalitet
document.addEventListener('DOMContentLoaded', initApp);
form.addEventListener('submit', handleAddGrocery);
clearButton.addEventListener('click', handleClearGroceryList);
groceryList.addEventListener('click', handleGroceryItem);
filterInput.addEventListener('input', handleFilterGroceries);
