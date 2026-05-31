//Exporting variable
export const name = "Kabiraj"
//Exporting function
export function greet(){
    console.log("Hello from export.js")
}
//Exporting class
export class Person {
    traveller(name){
        this.name = Kabiraj
    }
    showName(){
        console.log(`The name of the traveller is ${this.name}`)
    }
}
// Default export
export default function sayBye(){
    console.log("Goodbye!")
}