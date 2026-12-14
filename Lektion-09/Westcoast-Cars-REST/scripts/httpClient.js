export const getVehicle = async (id) => {
  const url = `http://localhost:3000/vehicles/${id}`;
  const response = await fetch(url);
  const data = await response.json();

  return data;
};

export const getAllVehicles = async () => {
  const url = 'http://localhost:3000/vehicles';
  const response = await fetch(url);
  const data = await response.json();
  return data;
};
