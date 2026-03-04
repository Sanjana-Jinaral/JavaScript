//Arithmetic Operators
const sum = 5 + 3; // Addition
const diff = 10 - 2; // Subtraction
const p = 4 * 2; // Multiplication
const q = 8 / 2; // Division
console.log(sum, diff, p, q);

//Assignment Operators
let n = 10;
n += 5;
n *= 2;
console.log(n);

//Comparison Operators
console.log(10 > 5);
console.log(10 === "10");

//Logical Operators
const a = true, b = false;
console.log(a && b); // Logical AND
console.log(a || b); // Logical OR

//Bitwise Operators
const resi = 5 & 1; // Bitwise AND
console.log(resi);

//Ternary Operator
const age = 18;
const status = age >= 18 ? "Adult" : "Minor";
console.log(status);

//Comma Operator
let n1, n2
const res = (n1 = 1, n2 = 2, n1 + n2);
console.log(res);

//Unary Operators
let x = 5;
console.log(++x); // Pre-increment
console.log(x--); // Post-decrement (Output: 6, then x becomes 5)

//Relational Operators
const obje = { length: 10 };
console.log("length" in obje);
console.log([] instanceof Array);

//BigInt Operators
const big1 = 123456789012345678901234567890n;
const big2 = 987654321098765432109876543210n;
console.log(big1 + big2);

//String Concatenation
const s = "Hello" + " " + "World";
console.log(s);

//Optional Chaining Operator
const obj = { name: "Aman", address: { city: "Delhi" } };
console.log(obj.address?.city);
console.log(obj.contact?.phone);

