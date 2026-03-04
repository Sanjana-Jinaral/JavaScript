// ***************** Operators *****************

let value =3
let negValue = -value //unary operator (negation)
// console.log(negValue);

// console.log(2+2);
// console.log(5-3);
// console.log(4*2);
// console.log(10/2);
// console.log(10%3); //modulus operator (gives the remainder)
// console.log(2**3); //exponentiation operator (2 raised to the power of 3)


let str1 = "Hello"
let str2 = "World"
let str3 = str1 + " " + str2 //string concatenation
console.log(str3);

console.log("1" + 2);
console.log(1 + "2");
console.log("1" + 2 + 2); // In the first two cases, the number is converted to a string and concatenated. In the third case, the first two numbers are added together before being concatenated with the string. In the fourth case, the first two numbers are added together before being concatenated with the string.
console.log(1 + 2 + "2"); // In the first two cases, the number is converted to a string and concatenated. In the third case, the first two numbers are added together before being concatenated with the string. In the fourth case, the first two numbers are added together before being concatenated with the string.

console.log(+true);
console.log(+"");

let num1, num2, num3
num1 = num2 = num3 = 2 + 2//assignment operator (right to left associativity)


let gameConter = 100
gameConter++ //increment operator (postfix)
console.log(gameConter);
++gameConter //increment operator (prefix)
console.log(gameConter);
