//Q1
// let str = "123";
// console.log(Number(str)+7);


// Q2
// let X=0;
// if(X){
//     console.log("Valid");
// }
// else{
//     console.log("Invalid");
// }

// Q3
// for(i=1 ; i<=10 ; i++){
//     if(i%2==0 ) continue;
//     console.log(i);

// }

// Q4
// const arr=[1,2,3,4,5]
// const newArr = arr.filter(function(num){
// return num%2==0;
// })
// console.log(newArr);

// Q4
// const arr=[1,2,3,4,5];
// const newArr = arr.filter(num => num%2==0 )
// console.log(newArr);

// Q5
// const arr1=[1,2,3];
// const arr2=[4,5,6];
// const res =[...arr1,...arr2];
// console.log(res);

// Q6
// const day = 2;
// switch (day) {
//     case 1:
//         console.log("Sunday");
//         break;

//     case 2:
//         console.log("Monday");
//         break;

//     case 3:
//         console.log("Tuesday");
//         break;

//     case 4:
//         console.log("Wednesday");
//         break;

//     case 5:
//         console.log("Thursday");
//         break;

//     case 6:
//         console.log("Friday");
//         break;

//     case 7:
//         console.log("Saturday");
//         break;

//     default:
//         console.log("Invalid Day");
// }

// Q7
// const arr = ["a", "ab", "abc"];
// const length = arr.map(str => {
//     return str.length;
// });
// console.log(length); 


// Q8
// const num = 15;
// if(num%3==0 && num%5==0){
//     console.log("Divisible by both");
// }
// else {
//     console.log("Not divisible by both");
// }

// Q9
// const square = (num) =>{
//     return num**2;
// }
// console.log(square(5));

// Q10
// function format({name , age}){
// return `${name} is ${age} years old`;
// }
// const person = {
//     name : "John",
//     age : 25
// }
// console.log(format(person));

// Q11
// function sum(...num){
//     let counter = 0;
//     for(let i=0;i<num.length;i++){
//         counter+=num[i];
//     }
//     return counter;
// }
// console.log(sum(1,2,3,4,5));


// Q12
// function delay() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Success");
//         }, 3000);
//     });
// }
// delay().then(console.log); 


// Q13
// const arr = [1, 3, 7, 2, 4];
// let X = 0;
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > X) {
//         X = arr[i];
//     }
// }
// console.log(X);

// Q14
// function fun(obj) {
//     return Object.keys(obj);
// }
// const person = { name: "John", age: 30 };
// console.log(fun(person));

// Q15
// const str = "The quick brown fox";
// const words = str.split(" ");
// console.log(words);

//=============================================
// Q1
// forEach applies a function to each element without break/continue, for...of supports break/continue and works on any iterable.

// Q2
// Hoisting moves declarations to the top of the scope, TDZ is the period before a let/const declaration where accessing it causes an error.

// Q3
// == compares values after type conversion, === compares value and type without conversion.

// Q4
// Catches errors to prevent program from stopping, important in asynchronous operations.

// Q5
// Conversion is explicit type change by the programmer, Coercion is automatic type change by JavaScript.

//==================================================