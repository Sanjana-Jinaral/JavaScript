// let score = "33abc"
// let score = null
// let score = undefined
let score = true


console.log(typeof score);
console.log(typeof(score));


let valueInNumber = +score //type coercion (string to number)
let valueInNumber2 = Number(score) //type coercion (string to number)

console.log(typeof valueInNumber);
console.log(typeof valueInNumber2);
console.log(valueInNumber);

//"33" => 33
//"33abc" => NaN (Not a Number, represents an invalid number)
//true => 1 ; false => 0

let isLoggedIn = "san"

let booleanIsLoggedIn = Boolean(isLoggedIn) //type coercion (number to boolean)
console.log(booleanIsLoggedIn);
//1=> true ; 0 => false
//"" => false (empty string is falsy)

let someNumber = 33

let stringNumber = String(someNumber) //type coercion (number to string)
console.log(typeof stringNumber);
console.log(stringNumber);

parseInt()  //converts a string to an integer, parsing until it encounters a non-digit character. If the first character cannot be converted to a number, it returns NaN.
parseFloat() //converts a string to a floating-point number, parsing until it encounters a non-digit character. If the first character cannot be converted to a number, it returns NaN.