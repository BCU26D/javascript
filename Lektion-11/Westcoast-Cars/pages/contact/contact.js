import HttpClient from '../../scripts/httpClient.js';

const form = document.querySelector('form');

const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  console.log(data);
  // Skicka till servern...
  const result = await new HttpClient('messages').addMessage(data);
};

form.addEventListener('submit', handleSubmit);
