const data_placeholder = document.querySelector('#data');

async function initApp() {
  // 1. Skapa en url
  const url = 'https://jsonplaceholder.typicode.com/users/';

  // 2. Gör ett fetch anrop
  const response = await fetch(url);

  // 3. Hämta in datat ifrån response body
  const data = await response.json();

  // 4. Skriv ut data i console window
  console.log(data);
}

document.addEventListener('DOMContentLoaded', initApp);
