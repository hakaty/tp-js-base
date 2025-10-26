// var x = 5
// let y = 10
// const z = 15

// x = 7
// y = 8
// // z = 9

// function testScope() {
//  if (true) {
//  var a = "var visible partout";
//  var b = "let visible ici seulement";
//  }
// console.log(a);
// console.log(b); // Pourquoi erreur ?
// }
// testScope(); 

// function sayHello(name) {
//  return `Bonjour ${name}`;
// }
// const sayHelloArrow = (name) => `Bonjour ${name}`;
// console.log(sayHello("Youssef"));       
// console.log(sayHelloArrow("Youssef"));

// const person = {
//  name: "Sara",
//  sayHello: function () {
//  console.log("Bonjour " + this.name);
//  },
//  sayHelloArrow: () => {
//  console.log("Bonjour " + this.name);
//  },
// };
// person.sayHello();
// person.sayHelloArrow(); 



// // --- EX4
// const person = { 
//   name: "youssef", 

//   sayHello: function () { 
//     console.log("Bonjour " + this.name); 
//   }, 

//   sayHelloArrow: () => { 
//     console.log("Bonjour " + (this?.name ?? "undefined"));
//   }, 
// };

// person.sayHello();       // Bonjour Sara
// person.sayHelloArrow();  // Bonjour undefined


// // --- Partie 2 : Import / Export de modules ---
// import messageModule, { PI, carre } from "./mathUtils.js";

// messageModule();               // Module mathUtils chargé !
// console.log("PI =", PI);       // PI = 3.14
// console.log("Carré de 5 =", carre(5)); // Carré de 5 = 25

// EX5
// // Exercice 5 – Manipulation de base

// const fruits = ["pomme", "banane", "orange"];

// fruits.push("kiwi"); // ["pomme", "banane", "orange", "kiwi"]

// fruits.pop(); 


// console.log(fruits);

// Exercice 6 – map, filter, reduce
const nums = [1, 2, 3, 4, 5];
console.log("x2 =", nums.map(n => n * 2));
console.log("Pairs =", nums.filter(n => n % 2 === 0));
console.log("Somme =", nums.reduce((sum, n) => sum + n, 0));

// Exercice 7 – find, some, every
console.log("Premier > 3 =", nums.find(n => n > 3));
console.log("Y a-t-il un < 0 ?", nums.some(n => n < 0));
console.log("Tous > 0 ?", nums.every(n => n > 0));

// Exercice 8 – Objets et déstructuration
const user = { id: 1, name: "Ali", city: "Rabat" };
const { name, city } = user;
console.log(`${name} habite à ${city}`);
const { name: fullName, ...rest } = user;
console.log(fullName);
console.log(rest);

// Exercice 9 – Promise simple
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});
p.then(result => console.log(result));

// Exercice 10 – async/await + fetch API
async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log("Utilisateurs :", data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}
getUsers();

// Exercice 11 – Template literals
const name2 = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name2}, il est ${hour}h`);

// Exercice 12 – Spread / Rest
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log("Spread =", arr2);
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log("Somme =", sum(1, 2, 3, 4));

// Exercice 13 – Optional chaining & Nullish coalescing
const settings = { theme: null };
console.log(settings.theme ?? "light");
const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email);
console.log(user2.address?.city);

// Gestion des produits
const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];
const aujourdHui = new Date();
const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
const total = valides.reduce((s, p) => s + p.prix, 0);
console.log("Produits valides :", valides);
console.log("Total :", total, "DH");


