//1 creating obj with name
const person = {
    name: "Kabiraj",
    greet: function(){
        console.log("Hello, my name is", this.name);
    }
    
}
person.greet();
//2calling method from another variable
const anotherGreet = person.greet
anotherGreet()
//3 using .bind()
const fixedGreet = person.greet.bind(person)
fixedGreet()
//4 using .bind() by crating two different objects
const person1 = {
    name: "Nirjan",
}
const person2 = {
    name: "Milan",
}
function sayName(){
    console.log("His name is", this.name)
}
const NirjanFunc = sayName.bind(person1)
const MilanFunc = sayName.bind(person2)
NirjanFunc()
MilanFunc()
//5 using tis inside a click handler
// const button = document.querySelector("button")
// button.addEventListener("click", function(){
//     console.log(this)
// })
//6 function strict mode and logging this
function strictExample(){
    "use strict"
    console.log(this)
}
strictExample()
//7 converting normal functions to arrow and its difference
const user = {
    name: "Kushal",
    normalFunction: function(){
        console.log("Normal", this.name)
    },
    arrowFuncton: ()=>{
        console.log("Arrow", this.name)
    }
}
user.normalFunction()
// user.arrowFunction()
//8 creating obj with nested obj and logging this
const company = {
    name: "TechCorp",
    employee:{
        name: "Kabiraj",
        showThis: function(){
            console.log(this)
            console.log(this.name)
        }
    }
}
company.employee.showThis()
//9 using .call() to borrow method
const personA = {
    name:"Nirjan,",
}
const personB = {
    name:"Kushal,",
}
function introduce(city){
    console.log("He is", this.name, "from", city)
}
introduce.call(personA, "Kathmandu")
introduce.call(personB, "Lalitpur")
//10 using .apply() to borrow method
introduce.apply(personA, ["America"])
introduce.apply(personB, ["Australia"])