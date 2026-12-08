function createGroceryItem(value) {
  const li = document.createElement('li');
  li.textContent = value;

  const deleteButton = document.createElement('button');
  deleteButton.classList.add('btn-delete');

  const icon = document.createElement('ion-icon');
  icon.setAttribute('name', 'trash-bin-outline');

  deleteButton.appendChild(icon);

  li.appendChild(deleteButton);

  return li;
}
