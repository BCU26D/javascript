// Funktioner för att hantera localStorage
function addToStorage(item, key) {
  const items = getFromStorage(key);
  items.push(item);
  localStorage.setItem(key, JSON.stringify(items));
}

function getFromStorage(key) {
  let items;
  if (!localStorage.getItem(key)) {
    items = [];
  } else {
    items = JSON.parse(localStorage.getItem(key));
  }
  return items;
}

function removeFromStorage(item, key) {
  let items = getFromStorage(key);
  items = items.filter((x) => x !== item);
  localStorage.setItem(key, JSON.stringify(items));
}

function clearStorage(key) {
  localStorage.removeItem(key);
}
