// var rollNo = 15;
// console.log(rollNo);

// let bool1 = true;
// console.log(bool1);
// console.log(typeof bool1);

// let num4 = NaN;
// console.log(num4);

// // let undef = undefined;
// // console.log(undef);
// // console.log(typeof undef);

// // null = null;
// // console.log(null);

// // string literals
// name = 'Sailesh';

// let sentence = `My name is ${name}`;
// console.log(sentence);

// const sym = Symbol("descriptiom");
// console.log(sym);
// console.log(typeof sym);

// //Non-Primitive

// //1. Arrays

// let arr1 = [1, 2, 3.555, 4, 5.0];
// console.log(arr1);
// console.log(typeof arr1);

// let arr4 = [];
// console.log(arr4);
// console.log(typeof arr4);

// console.log(arr1[0]);
// console.log(arr1[4]);

// for (let i = 0; i < arr1.length; i++) {
//     console.log(arr1[i])
// };

// let arr5 = [
//     [1, 2],
//     [3, 4],
//     [5, 6]
// ];

// console.log(arr5[(0, 0)])
// console.log(arr5[2]);

// //Objects:-

// let obj1 = {
//     name: "India",
//     age: 10000,
//     address: "South Asia"

// };
// console.log(obj1);
// console.log(typeof obj1);

// let obj3 = {
//     number: 123,
//     string: "name",
//     boolean: true,
//     arr: [1, 2, 3, 4, 5],
//     obj: {
//         type: "nested object",
//         also: "mixed data types",
//     },
// };

// console.log(obj3);

// console.log(obj3.number);

// //function:-
// let fn = () => { };

// console.log(fn);
// console.log(typeof fn);

// for (let i = 0; i < arr5.length; i++) {
//     for (let j = 0; j < 2; j++) {
//         console.log(arr5[i][j]);
//     }
// }

// //There are three ways of writing names for variables and functions:-

// //1. camelCase
// //2. snake_case
// //3. PascalCase(special):- used for writing Constructor functions onlu

// // let listOfStudents = [];

// let date = new Date();
// console.log(date.toLocaleDateString());

// //Conditionals :-These are the criteria to be fullfilled in order to execute some action.

// //Operators:- These are signs or symbols which is used to perform certain operations.

// //1. Arithmetic operator:-

// //A. Unary operators:- ++,--
// //a. Pre-increment:- ++variable
// //b. Post-increment:- variable++

// //c. Pre-decrement:- --variable
// //d. Post-decrement:- variable--

// //B. Binary operators:- +,-,*,/,%


// //2. Relational operator and Comparison operator:- >, <, ==, ===,!=,>=,<=



// //3. Logical operator:- &&, ||, !

// //AND (&&):-

// //A     B    A && B
// //T     T      T
// //T     F      F
// //F     T      F
// //F     F      F


// let icecream = true;
// let chocolate = true;

// if (icecream && chocolate) {
//     console.log("I am happy");
// }
// else {
//     console.log("I am sad");
// }

// //OR (||):

// //A   B    R
// //T   T    T
// //T   F    T
// //F   T    T
// //F   F    F


// if (icecream && chocolate) {
//     console.log("I am happy");
// }
// else {
//     console.log("I am sad");
// }

// //NOT (!)

// if (!icecream) {
//     console.log("I am happy");
// }
// else {
//     console.log("I am sad");
// }



// //4. Assignment operators:-

// //5. Bitwise operator:-


// //if
// let age = 20;
// if (age > 18) {
//     console.log("You are eligible to vote");
// }

// //if...else
// if (age > 18) {
//     console.log("You are eligible to vote");
// }
// else {
//     console.log("You are nit eligible to vote");
// }
// //else...if (elif)
// let percentage = 90;

// if (percentage >= 90) {
//     console.log("1st division with distinction");
// } else if (percentage >= 60) {
//     console.log("1st division");
// } else if (percentage >= 45) {
//     console.log("2nd division");
// } else if (percentage >= 33) {
//     console.log("3rd division");
// } else {
//     console.log("Sorry, you are fail!");
// }


// //switch case


// //ternary operator
// let x=3,y=6;
// let result= x>y?"x is greater":"y is greater";




// //nested conditions


// //LOOPS:- It is a block of code which can be executed as many as time we want (i.e. till condition satisfies)

// //Types:-
// //1. for loop

// // Synatx:- for(initialization; condition; updation){
// // block of code
// //}

//   for(let i=0; i<10;i++)
//   {
//     console.log(i);
//   }
// let i=0;

// for(;i<10;){
//     console.log(i);
//     i++; 
// }

// let fruits=["apple","orange", "grapes", "papaya","guava"];

// for(let i=0;i<fruits.length;i++)
// {
//     console.log(i); 
//     console.log(fruits[i]);
// }



// //2. while loop

// let j=0;

// while(j<10)
// {
//     console.log(j);
//     j++;
// }

// let k=0;
// while(k<fruits.length)
// {
//     console.log(k);
//     console.log(fruits[k]);
//     k++;
// }

// //3. do... while loop
    
// let s=0;
// do{
//     console.log(s);
//     s++;

// }while(s<10);

// let t=10;
// do{
//     console.log(t);
//     console.log(fruits[t]);
//     t++;
// }while(t<fruits.length);

// //4. for...in loop
// let obj={
//     name:"August 2025",
//     domain:"FSD",
//     batch:"RP25"
// };

// for(let key in obj){
//     console.log(key, obj[key]);
// }


// for(let fruit in fruits)
// {
//    console.log(fruits[fruit]);
// }

// let str="I am a Full Stack Developer";
// for(let char in str){
//     console.log(str[char]);
// }

// //5. for....of loop

// for (let fruit of fruits)
// {
//     console.log(fruit);

// }

// //6. forEach method:- used with arrays

// //Synatx:
// //arrayName.forEach(() => {});

// fruits.forEach(fruit => {
//     console.log(fruit);
// });

// //break and continue keywords

// for(let i=0;i<10;i++)
// {
//     console.log(i);
//     break;
// }

// for(let i=0;i<10;i++)
// {
//     if(i==5 || i==6)
//     {
//         continue;
//     }

//     console.log(i);
// }

// //Functions:- It is a block of code which can be called whenever needed. It helps us to avoid the repetition of the logic.

// //Syntax :- 

// // function nameOfFunction() {
// //     body of the function;
// // }

// //Call/Invoke
// //nameOfFunction

// // function nameOfFunction(arguments/parameters)
// // {
// //     body of the function;
// // }

// //Classification of function:-

// //A. Non-parameterized function:- These functions does not have any argument with it. These are also known as static function.
// function printName(){
//     console.log("My name is Lelouch");
// }


// printName();


// //B. Parameterized Function:- These functions has arguments with it. These are also known as dynamic function.

// function callName(name){
//     console.log("My name is "+ name);
// }

// callName("Lelouch");

// function printInfo(name, age ,address){
//     return `My name is ${name} and i am ${age} years old, I'm from ${address}`;
// }

// console.log(printInfo("Lelouch", 18, "Britannia"));

// //Types of functions:-
// //3. Function Expression:-Here, the function is stored in  a variable and there is no name for the function. It is also called anonymous function.

// //Syntax:- const variableName= function() {}

// let add= function(a,b){
//     return a+b;
// };

// console.log(add(5,7));

// //4.  Arrow function :- These are the short syntax of a function where we have replaced function keyword qith =>. It was introduced on ES6 update. It is also an anonymous function.

// //Synatax :- () => {}

// const printDetails = (name, age, address) => {

//     return `My name is ${name} and I am ${age} years old, I'm from ${address}`;
// }

// console.log(printDetails("Lelouch", 25, "Britannia"));

// const square=(num) =>{
//     return num*num;

// }


// console.log(square(5));

// //5. Anonmyous= Function:- Usually anonymous function are used as a callback function.

// setTimeout(function(){
//     console.log("My name is Lelouch");}, 10000);

// //6. IIFE:- Immediately Invoked Function Expression:- This function gets called as soon as it is written.

// //Syntax:- (function() {}) ()

// (function(){
//     console.log("The function executes automatically.");
// }) ();

// //7. Constructor Function

// //Syntax:- function FunctionName(arguments){
// //    this.argument=argument;
// // }
// // const variableName= nw FunctionName(argumentValue);

// function Person(name, age, height){
//     this.name=name;
//     this.age=age;
//     this.height=height;
// }


// const p1=new Person("Lelouch", 18, "6ft");
// console.log(p1);

// const p4=new Person("Hello", 20, "5ft8in");
// console.log(p4);

// //8. Asynchronous Function:- These functions are used to execute after certain delay.
// //Syntax:- async function functionName() {}

// async function fetchData() {
//     let res=await fetch("https://jsonplaceholder.typicode.com/users");
//     let data=await res.json();
//     console.log(data);

// }

// fetchData();

// //9. Callback Function:- A function which can be passed as an argument to another function is a callback function. This also a type of asynchronous function.
// //Syntax:- function functionName(arguments, callback) {}

// function greet(name, callback){
//     console.log(`Hello ${name}`);
//     callback();
// }

// function sayBye(){
//     console.log("Goodbye");
// }

// greet("Sailesh",sayBye);

// function parent(dad, child){
//     console.log("I have to work");
//     child();
// }


// function child(){
//     console.log("I also have to work.");
// }

// parent("father", child);


// //10. Higher order Function:- A function which can return to another or can take another function as its argument is called HDF.

// function multiply(factor){
//     return function(num){
//         return num*factor;
//     };
// }

// const double = multiply(2);
// console.log(double(5)); 

// //11. Recursive function :- A function which calls itself to solve a particular task.


// function factorial(n){
//     if(n==0) return 1;

//     return n*factorial(n-1);

// }

// console.log(factorial(5));

// let n=4;
// if(n%2 === 0){
//     console.log("even");
// }


// if(n%2 === 0) console.log("even");

// //12. Method Function/ Object Method:- These are the functions which are the properties of an object.

// let Obj={
//     name:"Lelouch",
//     age:25,
//     greet: function (name){
//         console.log(`Hello ${this.name}`);
//     }


// };

// Obj.greet();

// //13.Class Method (ES6 classes):- A function when defined inside a class is class method.


// class Animal{
//     speak() {
//         console.log("Animal speak");
//     }
// }

// const dog= new Animal(); 
// dog.speak();

// //14. Function Currying:- 

// function chicken(protein){
//     return function (fat){
//         return `Hi ${protein} and less ${fat}`;
//     };
// }

// console.log(chicken(13)(0.2));


// function sum(a){
//     return function(b){
//          return a+b;
//     }
// }


// console.log(sum(199)(205));

// //Generator function, closures, memoization

// //Closure

//  function makeCounter() {
//   let count = 0; // outer variable

//   return function() {
//     count++;
//     console.log(count);
//   };
// }

// const counter = makeCounter();
// counter(); // 1
// counter(); // 2
// counter(); // 3

// //Generator

// function* numberGenerator() {
//   yield 1;
//   yield 2;
//   yield 3;
// }

// const gen = numberGenerator();

// console.log(gen.next().value); // 1
// console.log(gen.next().value); // 2
// console.log(gen.next().value); // 

// //Memoization

// function memoizedSquare() {
//   const cache = {};

//   return function(num) {
//     if (cache[num]) {
//       console.log("Fetching from cache...");
//       return cache[num];
//     } else {
//       console.log("Calculating...");
//       const result = num * num;
//       cache[num] = result;
//       return result;
//     }
//   };
// }

// const square1 = memoizedSquare();

// console.log(square1(4)); // Calculating... 16
// console.log(square1(4)); // Fetching from cache... 16


// // Array Methods:- 

// let colors= ['red','blue', 'green','orange','yellow' ];
// console.log(colors);

// // length is a property which give the total element present in the array
// console.log(colors.length);

// colors.push("violet"); //adds the element at the end of an array
// console.log(colors);

// colors.unshift('gray'); // adds element at the start of the array
// console.log(colors);


// colors.pop(); //deletes element from the end of an array
// console.log(colors);

// colors.shift(); // deletes element from the start of an array
// console.log(colors);

// let fruitss=["apple","orange","mango", "guava"];
// console.log(fruitss);

// let newArray=colors.concat(fruitss); //adds two or more arrays together
// console.log(newArray);

// let slice=newArray.slice(4); //breaks the array with starting index and all the way up to the end of the array
// console.log(slice);

// let newSlice=newArray.slice(1, 5); //breaks the array with starting index and ending index (ending index is not inclusive)
// console.log(newSlice);

// console.log(newArray.sort());//sort array in ascending order or lexicographical order

// console.log(newArray.indexOf("orange")); // give the first matching index for the given element

// console.log(newArray.lastIndexOf("orange"));// gives the last matching index for the given element

// console.log(newArray.indexOf('gray')); //for indexOf and lastIndexOf if thre are no march then the value is -1

// let cars=["Mustang GT", "Ford Mustang", "Camero GT"];
// console.log(cars);

// console.log(cars.fill("Honda"));// It will replace all the elements of an array with one static value

// console.log(cars.fill("Mercedes Benz", 1,2)); // Ot can also replace element at particular index where ending index is excclusive

// console.log(newArray.reverse());// reverse an array

//  console.log(newSlice.includes("red")); // will give true if element exists else return false

//  console.log(newArray.join("+"));

// console.log(newArray.join(" ")); //this will convert an array into a string which the elements are seperated by separator (deliminator), if no deliminator is passed then by default ',';

// console.log(newArray.toString()); 

// let nums1=[1,2,3,4,5,6];

// let stringNums=nums1.toString();
// console.log(stringNums);

// let num=49;
// let  bnum=num.toString(8); //commonly used radix are 2,8,10 and 16 which represent binary, octal, decimal and hexa-decimal number system respectively.
// console.log(bnum);

// let date1=new Date();
// console.log(date1);

// let stringDate=date.toString();
// console.log(stringDate);

// stringDate=date.toUTCString();

// console.log(stringDate);

// let localDate=date.toLocaleTimeString();
// console.log(localDate);

//  //3. Iteration methods:- Iterate over array elements and perform operation.[forEach(), map(), filter(), reduce(), some(), every(), find(), findIndex()]

// //forEach() :- used to iterate over an array.

// // for (let i=0; i<fruits.length; i++){
// // console.log(fruits[i])
// //}

// fruits.forEach((fruit)=>{
//     console.log(fruit);
// });

// // map():- It will iterate over an array and it can also modify the element of that array at the same time.
// // map() returns a new array.

// let nums2=[90,88,87,85,45,32,19,11]
// console.log("Original array ->", nums2);

// for(let i=0; i<nums2.length;i++)
// {
//     let val=nums2[i]/2;
//     console.log(val);
// }

// let divBy2=nums2.map((num)=> num/2);
// console.log(divBy2);

// // filter():- it wil iterate over an array and at the same it can filter the required elements.

// for(let i=0;i<nums1.length;i++){
//     if(nums2[i]%2===0){
//        console.log(nums2[i]);
//     }
// }

// let even=nums2.filter((num) => num%2 === 0);
// console.log(even);

// //reduce() :- It reduces the array element into a single value
// let val= nums2.reduce((acc,curr) => acc+curr, 10);
// console.log(val);

// let s1=['hello','world','welcome','to', 'the', 'world', 'of', 'Meta'];

// let val1= s1.reduce((acc,curr) => acc+curr, 10);
// console.log(val1);

// let s2=['hello',90,'welcome',80, 'the', 70, 'of', 60];

// let val2= s2.reduce((acc,curr) => acc+curr, 10);
// console.log(val2);


// let arrn=[1,2,3,4,5,6,7,8,9];
// let val3= arrn.reduce((acc,curr,idx) => {if(idx>=2){
//     return acc+curr
// }
//  return acc}, 10);
// console.log(val3);


// // some() :- It searches for value in the array and returns true or false

// odd=nums1.some((num) => num%3 ===0);
// console.log(odd);

// // every():-

// odd=nums1.every((num)=> num%3 === 0);
// console.log(odd);

// // find():-


// //findIndex():-

// //4. Other methods:-

// //Array.isArray():- It checks whether the given variable is an array or not and returns true or false.

// console.log(Array.isArray(nums1));

// //flat():- It converts nested arrays(2D, 3D arrays) into a 1D-Array.

// let nested=[[1,2],
// [3,4],
// [5,6],];

// console.log(nested);

// let flat=nested.flat();
// console.log(flat);
// // flatMap():-


 


























