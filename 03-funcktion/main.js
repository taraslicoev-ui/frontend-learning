// const getFullName = (firstName, lastName) => `${firstName} ${lastName}`;

// console.log(getFullName("John", "Doe"));

const calcPrice = (price, discount = 0) => {
  return price - (price * discount) / 100;
};

console.log(calcPrice(100)); // Output: 80

// const isEven = (n) => n % 2 === 0;

// console.log(isEven(4)); // Output: true

// const createUser = (name, age) => ({
//   name,
//   age,
//   isAdult: age >= 18,
// });

// console.log(createUser("Alice", 25)); //

// let x = 1;
// const test = () => {
//   let x = 2;
//   if (x === 3) {
//     let x = 3;
//   }
//   return x;
// };

// console.log(test()); // Output: 2
let x = 1;

const testB = () => {
  x = 2; // коробка x в комнате функции
  if (true) {
    x = 3; // новой коробки нет → ищем ближайшую: это x функции → кладём 3
  }
  return x; // 3
};
console.log(testB());
console.log(x);
