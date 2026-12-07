// Hämta in en referens till det enda formulär vi har i applikationen
const form = document.querySelector('form');
const input = document.querySelector('#item-input');
const groceryList = document.querySelector('.items');
const clearButton = document.querySelector('#clear');
const saveButton = document.querySelector('form > button');
const filterInput = document.querySelector('#filter');

let isInEditMode = false;

function initApp() {
  const groceries = getFromStorage('groceries');

  groceries.forEach((grocery) => {
    const li = createGroceryItem(grocery);
    groceryList.appendChild(li);
  });
}

function handleAddGrocery(e) {
  e.preventDefault();
  const grocery = input.value;

  if (grocery.length > 0) {
    if (isInEditMode) {
      const groceryToUpdate = groceryList.querySelector('.edit-mode');
      groceryToUpdate.classList.remove('.edit-mode');
      groceryToUpdate.remove();
      isInEditMode = false;
    }

    const li = createGroceryItem(grocery);
    groceryList.appendChild(li);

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
    isInEditMode = true;
    input.value = e.target.textContent;

    e.target.classList.add('edit-mode');

    saveButton.classList.add('btn-edit');

    saveButton.innerHTML =
      '<ion-icon name="create-outline"></ion-icon> Uppdatera';
  }
}

function handleFilterGroceries(e) {
  const filterValue = e.target.value.toLowerCase();
  const groceries = document.querySelectorAll('li');

  console.log(groceries);
  for (let item of groceries) {
    const groceryName = item.firstChild.textContent.toLowerCase();

    if (groceryName.indexOf(filterValue) != -1) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  }
}

document.addEventListener('DOMContentLoaded', initApp);
form.addEventListener('submit', handleAddGrocery);
clearButton.addEventListener('click', handleClearGroceryList);
groceryList.addEventListener('click', handleGroceryItem);
filterInput.addEventListener('input', handleFilterGroceries);
