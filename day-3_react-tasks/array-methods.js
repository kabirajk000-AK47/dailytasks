//map to double numbers
const numbers = [1, 2, 3, 4, 5]
const doubled = numbers.map(num => num * 2)
console.log(doubled)
//filter to get even numbers
const numbers1 = [1, 2, 3, 4, 5, 6]
const evens = numbers1.filter(num => num % 2 === 0)
console.log(evens)
//reduce to calculate sum
const numbers3 = [10, 20, 30, 40]
const sum = numbers3.reduce((total, num) => total + num, 0)
console.log(sum)
//using find
const users = [
{ name: "Ram", age: 15 },
{ name: "Hari", age: 20 },
{ name: "Sita", age: 25 }
]
const adult = users.find(user => user.age > 18)
console.log(adult)
//using forEach
const fruits = ["apple", "banana", "orange"]
fruits.forEach((fruit, index) => {
console.log(index, fruit)
})
//using map
const users1 = [
{ name: "Ram", age: 20 },
{ name: "Hari", age: 25 },
{ name: "Sita", age: 22 }
]
const names = users1.map(user => user.name)
console.log(names)
//using filter
const products = [
{ name: "Pen", price: 20 },
{ name: "Book", price: 150 },
{ name: "Pencil", price: 10 }
]
const cheapProducts = products.filter(product => product.price < 100)
console.log(cheapProducts)
//using reduce
const numbers4 = [10, 45, 22, 99, 34]
const max = numbers4.reduce((highest, num) =>
num > highest ? num : highest
)
console.log(max)
//using map and filter together
const users2 = [
{ name: "Ram", age: 17 },
{ name: "Hari", age: 20 },
{ name: "Sita", age: 25 }
]
const adultNames = users
.filter(user => user.age >= 18)
.map(user => user.name.toUpperCase())
console.log(adultNames)
//using forEach to build an HTML unordered list string
const items = ["Apple", "Banana", "Orange"]
let html = "<ul>"
items.forEach(item => {
html += `<li>${item}</li>`;
})
html += "</ul>"
console.log(html)


