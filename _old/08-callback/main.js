/*
const loadUser = (id, callback) => {
  console.log('Загрузка пользователя...');
  setTimeout(() => {
    const user = {id, name: 'Taras'}
    callback(user)
  },1500)
}

loadUser(1, (user) => {
  console.log('Получен:', user)
})*/

/*
console.log(1)
setTimeout(() => console.log(2))
Promise.resolve().then(() => console.log(3))
console.log(4)*/

// console.log("A"); //1
// setTimeout(() => console.log("B"), 1000); //4
// setTimeout(() => console.log("C"), 0); //3
// console.log("D"); //2

/*
console.log('start') //1
setTimeout(() => console.log('timeout'), 0) //5
Promise.resolve().then(() => console.log('promise 1')) //3
Promise.resolve().then(() => console.log('promise 2')) //4
console.log('end') //2*/

/*
setTimeout(() => console.log('1'), 0)//3
Promise.resolve().then(() => {
  console.log('2')//2
  setTimeout(() => console.log('3'), 0)//4
})
console.log('4')//1
*/

setTimeout(() => {
  console.log("A"); //2
  Promise.resolve().then(() => console.log("B")); //3
}, 0);

setTimeout(() => console.log("C"), 0); //4

console.log("D") //1