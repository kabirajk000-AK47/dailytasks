const obj1 = {a:1,b:2}
const obj2 = {c:3,d:4}
//merging
const mergedObj = {...obj1, ...obj2}
//Destructuring
const {a,d} = mergedObj
//loging results
console.log(a)
console.log(d)