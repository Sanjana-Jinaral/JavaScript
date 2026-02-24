const accountId = 144553 //constent
let accountEmail = "abccc@gmail.com" //var
var accountPassword ="12345"
accountCity ="Jaipur" //global var
let accountState; //undefined

//accountId = 2 // not allowed

accountEmail ="xyz@gmail.com"
accountPassword = "212122122"
accountCity = "pune"

console.log(accountId);

/*
prefer not to use var
because of issue in block scope and functional scope
*/
console.table([accountId, accountEmail, accountPassword, accountCity, accountState])

/*
var is scoped to the function, while let and const are scoped to the block in which they are defined.
var is function-scoped, let and const are block-scoped.
 */


/*
Which of the following is a valid way to interpolate a variable into a string?
ans:
"My age is " + age;

`My age is ${age}`;
You can use string concatenation (+) or template literals (${}) for string interpolation in JavaScript.
 */