//Control Statements in JavaScript
//if statement
const num1 = 5;

if (num1 > 0) {
    console.log("The number is positive.");
};

//if-else statement
let num = -10;

if (num > 0)
    console.log("The number is positive.");
else
    console.log("The number is negative");

//switch statement
let number = 5;

switch (number) {
    case 0:
        console.log("Number is zero.");
        break;
    case 1:
        console.log("Nuber is one.");
        break;
    case 2:
        console.log("Number is two.");
        break;
    default:
        console.log("Number is greater than 2.");
};

//ternary operator
let numb = 10;

let result = numb >= 0 ? "Positive" : "Negative";

console.log(`The number is ${result}.`);

//for loop
for (let i = 0; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
};

//while loop
let id = 1;

while (id <= 5) {
    console.log(id);
    id++;
}

//do-while loop
let j = 1;

do {
    console.log(j);
    j++;
} while (j <= 5);