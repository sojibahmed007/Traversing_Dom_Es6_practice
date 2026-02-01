// const person={
//     name: 'Alice',
//     age: 30,
//     city: 'New York'
// }
// const {name, age, city} = person;
// console.log(name);
// const friends = ['Bob', 'Charlie', 'David'];
// const [firstFriend, secondFriend, thirdFriend] = friends;
// console.log(firstFriend);
// const newFriends = ['Eve', ...friends, 'Frank'];
// console.log(newFriends);
// //template literals
// const greeting = `Hello, my name is ${name}. I am ${age} years old and I live in ${city}.`;
// console.log(greeting);
// //arrow functions
// const add = (a, b) => a + b;
// console.log(add(5, 3));
// Object.values(person);
// Object.entries(person);
// console.log(Object.values(person));
// console.log(Object.entries(person));
// delete person.age;
// console.log(person);
// //for in loop
// for (const key in person) {
//     console.log(Object.keys(person));
// }
// module 31
//Acess values,nested object,optional chaining,bracket notation
// const student = {
//     name: 'John',
//     age: 22,
//     address: {
//         street: '123 Main St',
//         city: 'Los Angeles',
//         country: 'USA'
//     },
//     subjects: ['Math', 'Science', 'History']
// };
// console.log(student.name); // Accessing value using dot notation
// console.log(student['age']); // Accessing value using bracket notation
// console.log(student.address.city); // Accessing nested object
// console.log(student.subjects[1]); // Accessing array element
// // Optional chaining
// console.log(student.address?.zipCode); // Undefined, no error   
// console.log(student["address"] ["country"]); // Accessing value using bracket notation
//array_map
// const numbers = [1, 2, 3, 4, 5];
// const squaredNumbers = numbers.map(num => num * num);
// console.log(squaredNumbers);
//for_each filter find
// const products = [
//     { id: 1, name: 'Laptop', price: 1000 },
//     { id: 2, name: 'Phone', price: 500 },
//     { id: 3, name: 'Tablet', price: 300 }
// ];
// //sproducts.map(p => console.log(p));
// //for_each
// // products.forEach(product => {
// //  if(product.price > 400){
// //     console.log(product);
// //  }  
// // });
// //filter
// // const expensiveProducts = products.filter(product => product.price > 400);
// // console.log(expensiveProducts);
// //find
// const foundProduct = products.find(product => product.id === 2);
// console.log(foundProduct);
//reduce
// const cart = [
//     { id: 1, name: 'Book', price: 15 },
//     { id: 2, name: 'Pen', price: 5 }, 
//     { id: 3, name: 'Notebook', price: 10 }
// ];
// const totalPrice = cart.reduce((total, product) => total + product.price, 0);
// console.log(totalPrice);
// const products = [
//     { id: 1, name: 'Laptop', price: 1000, colour: 'Silver', brand: 'Dell' },
//     { id: 2, name: 'Phone', price: 500, colour: 'Black', brand: 'Samsung' },
//     { id: 3, name: 'Tablet', price: 300, colour: 'White', brand: 'Apple' },
//     { id: 4, name: 'Watch', price: 200, colour: 'Blue', brand: 'Sony' },
//     { id: 5, name: 'Tablet', price: 500, colour: 'red', brand: 'Apple' }

// ];
// //map use find brand apple and increse 1000 price 
// const updatedProducts = products.map(product => {
if (product.brand === 'Apple') {
//         product.price=product.price + 1000;
//     }
//     return product;
// });
// console.log(updatedProducts);
//class
// class product {
//     constructor(name, price) {
//         this.name = name;
//         this.price = price;
//     };
//     display() {
//         console.log(`Product: ${this.name}, Price: ${this.price}`);
//     };
// }
// const prod1 = new product('Laptop', 1200);
// prod1.display();    

