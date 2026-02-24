console.log(null === undefined) //false (strict comparison, no type coercion {checks value + type})
console.log(null == undefined)   // true  (loose comparison, type coercion happens {allows type coercion})

//Type coercion: automatically converts one data type into another when comparing or performing operations.

console.log(5 > 3 > 2) //false (first, 5>3 evaluates to true(1) ,1>2 is evalued)

console.log([] === []); //false (they point to different memory locations)

console.log("10" < "9") //true (lexicographical comparison, "1" is less than "9")

console.log(NaN === NaN) //false (NaN(represents invalid number) is not equal to anything, including itself)

console.log(true == 1) //true (loose comparison, true is coerced to 1)

console.log(undefined > 0) //false (undefined is not a number, so it is treated as NaN in numeric comparisons, and NaN is not greater than any number)

console.log("5" === 5) //false (strict comparison (value+type), no type coercion, different types)

console.log([1, 2] == [1, 2]) //false (they are different objects in memory, so they are not equal even though their contents are the same)

console.log(Infinity > 1000) //true (Infinity is greater than any finite number)

