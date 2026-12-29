const users = [
  { id: 1, name: "Taras", age: 25, isActive: true },
  { id: 2, name: "Olena", age: 17, isActive: false },
  { id: 3, name: "Ivan", age: 32, isActive: true },
];

console.log(users.find((user) => user.name === "Ivan"));
console.log(
  users.map(
    ({ name, isActive }) => `${name} ${isActive ? "Активен" : "не активен"}`,
  ),
);

const result = users
  .filter((user) => user.age > 20 && user.isActive)
  .map((user) => user.name);

console.log(result);
