//for-of
//  → Used for Arrays (Values)
//  → It gives you values directly
const fruits = ["apple", "banana", "cherry"];

for (const fruit of fruits) {
  console.log(fruit);
}


//for-in
//  → Used for Objects (Keys)
//  → It gives you keys directly(property names)
//  → Works on arrays too, but it gives you indices (keys) instead of values
const person = {
  name: "Sanjana",
  age: 22,
  city: "Bangalore"
};

for (const key in person) {
  console.log(key, person[key]);
}


//forEach()
//  → Used for Arrays (Values)
//  → It gives you values directly
// → Works only on arrays
// → Uses a function (callback)
const fruitss = ["apple", "banana", "cherry"];

fruitss.forEach(function(fruit) {
  console.log(fruit);
});

