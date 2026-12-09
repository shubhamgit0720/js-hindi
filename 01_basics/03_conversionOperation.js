let score = "shubham"

// console.log(typeof score); 
// console.log(typeof (score)); 

let valueInNumber = Number(score) 
// console.log(typeof valueInNumber);  
// console.log(valueInNumber); 

// "33" => 33
// "33abc" => NaN
// true => 1 ; false => 0

let isLoggedIn = "shubham"
let BooleanIsLoggedIn = Boolean(isLoggedIn)
// console.log(BooleanIsLoggedIn); 

// 1 => true; 0 => false
// "" => false
// "shubham" => true

let someNumber = 33
let stringNumber = String(someNumber)
// console.log(stringNumber);
// console.log(typeof stringNumber); 

// ***********************************************  Operations  *******************************************************

let value = 3
let negValue = -value
// console.log(negValue); 

// console.log(2+2);
// console.log(2-2);
// console.log(2*3);
// console.log(2**3);
// console.log(2%3);
// console.log(2/2);

let str1 = "hello"
let str2 = " shubham"

let str3 = str1 + str2
// console.log(str3); 

// console.log("1" + 2);
// console.log(1 + "2");
// console.log("1" + 2 + 2);
// console.log(1 + 2 + "2");

// console.log(3 + 4 * 5 % 3); // This syntax is not prefered in industry. 
// console.log((3 + 4) * 5 % 3);

// console.log(+true); // but this type of syntax is not prefered in industry.
// console.log(+"");


let num1, num2, num3

num1 = num2 = num3 = 2 + 2

let gameCounter = 100
// gameCounter++;
++gameCounter;
console.log(gameCounter);


// PREFIX (++a)
// First increment the value, then use it.

// Example:
let a = 5;
let b = ++a;

console.log(a); // 6
console.log(b); // 6


// POSTFIX (a++)
// First use the old value, then increment it.

// Example:
let x = 5;
let y = x++;

console.log(x); // 6
console.log(y); // 5


// DIFFERENCE:
// Prefix  = Increment first, then use.
// Postfix = Use first, then increment.
