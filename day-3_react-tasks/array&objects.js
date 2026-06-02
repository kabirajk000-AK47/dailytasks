//array with colors
const colors = ["red", "blue", "green", "yellow", "orange"];
console.log(colors[2])
//object book
const book = {
    title: "Atomic Habits",
    author: "James Clear",
    year: 2018,
    genre: "Self-help"
}
console.log(book)
//update book
const updatedBook = {
    ...book,
    isRead: true
}
console.log(updatedBook)
//array of three objects
const students = [
    { name: "Kabiraj", grade: "A" },
    { name: "Sita", grade: "B+" },
    { name: "Ram", grade: "A-" }
];

console.log(students);
//nested object
const company = {
    name: "Tech Solutions",
    location: "Kathmandu",
    employees: ["Kabiraj", "Sita", "Ram"]
};
//array. of numbers
const numbers = [10, 20, 30];
const increasedNumbers = numbers.map(num => num + 5);
console.log(increasedNumbers)
//object car
const car = {
    brand: "Toyota",
    model: "Corolla"
}
const updatedCar = {
    ...car,
    color: "White"
};
console.log(updatedCar)
//shopping list
const shoppingList = ["Milk", "Bread", "Eggs"]
const updatedShoppingList = ["Rice", ...shoppingList]
console.log(updatedShoppingList)
//profile
const profile = {
    name: "Kabiraj",
    age: 20,
    address: {
        city: "Kathmandu",
        country: "Nepal"
    }
};
console.log(profile);
//products
const products = [
    { name: "Laptop", price: 800, stock: 10 },
    { name: "Mouse", price: 20, stock: 50 },
    { name: "Keyboard", price: 40, stock: 30 }
]
const productInfo = products.map(({ name, price }) => ({
    name,
    price
}))
console.log(productInfo)