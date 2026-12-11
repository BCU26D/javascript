/**************************************/
// Array.reduce()
/**************************************/
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Ett mycket enkelt exempel
// Skapa en funktion

/*
const calculateTotal = () => {
  let acc = 0;
  for (let number of numbers) {
    acc += number;
    // acc = acc + number;
  }

  return acc;
};

console.log(calculateTotal());
*/
/*
const totalValue = numbers.reduce((acc, current) => acc + current, 0);
console.log(totalValue);
*/

const cart = [
  { id: 1, product: 'skruvdragare', price: 2995, quantity: 1 },
  { id: 2, product: 'spikpistol', price: 4995, quantity: 1 },
  { id: 3, product: 'cirkelsåg', price: 1595, quantity: 2 },
  { id: 4, product: 'sänksåg', price: 3995, quantity: 1 },
];

console.log(cart);

const cartSum = cart.reduce(
  (sum, product) => (sum += product.price * product.quantity),
  0,
);
// const cartSum = cart.reduce((sum, product) => {
//   return (sum += product.price * product.quantity);
// }, 0);
console.log(cartSum);
