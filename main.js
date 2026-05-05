//default function import
const hello=require("./eng")

//named function imports
const {add, subtract, multiply, division}= require("./math")






hello()
console.log(add(9,7));
console.log(subtract(7,10));
console.log(multiply(2,9));
console.log(division(6,10));