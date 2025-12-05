// Modifying HTML, CSS using JS (DOM Manipulation)

//1. Accessing DOM:- These are ways to acces the DOM.

//a. window.document :- With this we will be able to access all the window properties. Window itself is an object.

// console.log(window);
// console.log(window.document);

//b. doucument :- It is a global object that reperesents the entire HTML document. Through thos, we can access any element and modify it.

// console.log(document);

//2. DOM Selection Methods:- DOM providers methods to select elements from the HTML so we can read or modify them.

//a. Single element selection:- This will select only one element(the first match).

//i. document.getElementByID("id") :- Selects an element by its unique id.
// console.log(document.getElementById("title"));

//let container=document.getElementById("container");
//console.log(container);

//const heading = document.getElementById("title");
//console.log(heading);
//console.log(heading.textContent());

//ii. document.querySelector("selector"):- Selects the firdt element matching a CSS selector (id, class, tag) etc.
// const para=document.querySelector(".text");
// console.log(para);
// console.log(para.textContent);

//In case of no mathc found it returns null.
// const dummy=document.querySelector("#id");
// console.log(dummy);

//b. Multiple element selction:- Selects multiple elements matching the criteria.

//i. document.getElementByClassName("className"):- Selects elements by its className

// const text=document.getElementsByClassName("text");
// console.log(text);
// console.log(text.length);
// console.log(text[0].textContent);
// console.log(text[1].textContent);

//In case of no match found it returns [];

// const dummy=document.getElementsByClassName("dummy");
// console.log(dummy);

//ii. document.getElementsByTagName("tagName"):- Selects elements by its tagName/elementName/

// const allParas=document.getElementsByTagName("p");
// console.log(allParas);
// console.log(allParas.length);
// console.log(allParas[0].textContent);
// console.log(allParas[1].textContent);

///iii. document.querySelectorAll("selector"):- Selects all the element matching a CSS selector (id, class, tag), etc.

// const paraList=document.querySelectorAll(".text");
// console.log(paraList);
// console.log(paraList.length);
// console.log(paraList[0].textContent);
// console.log(paraList[1].textContent);

//3. Traversing the DOM:- Once you select the element, you can travel around DOM using properties like:-

//a. parentNode, parentElement :- Go up the tree
//b. childNodes, children, firstChild, lastChild :- Go down the tree
//c. nextSibling, previousSibling :- Go sideways.

// const heading= document.getElementById("title");
// // // parentNode:- This returns the parent node (like:- element, text, comments, etc)
// console.log(heading.parentNode);

// // parentElement:- Reutrns the parent only if it's an element, if not the null.
//console.log(heading.parentElement);

// const container=document.getElementById("container");
// // // childNodes:- Returns all child nodes, including text nodes (like whitespacesm like breaks).
// console.log(container.childNodes);

//children :- Returns only element nodes.
//console.log(container.children);

// // firstChild :- Returns the first child node, including text nodes.
//console. log(container.firstChild);

// // firstElementChild :- Returns only the first child that is an element nodes.
//console.log(container.firstElementChild)

// // lastChild:- Returns the last child node, including text nodes.
// console.log(container.lastChild);

// // lastElementChild:- Returns the last child node, including text nodes.
// console.log(container.lastChild);

// const para1= document.querySelector(".text");
// // nextSibling:- Returns next sibling node, including text nodes and comments.
// console.log(para1.nextSibling);

// // nextElementSibling:- Returns only the next sibling that is an element nodes.
// console.log(para1.nextElementSibling);

// const para2= document.querySelectorAll(".text")[1];
// // previousSibling :- Return the previous sibling node, including text nodes and comments.
// console.log(para2.previousSibling);

// // previousElementSibling:- Returns only the previous sibling that is an element node.

// console.log(para2.previousElementSibling);

// 4. DOM Manipulation :-

//A. Changing Content:- Changing DOM Contents (You can change the text or HTLML of an element).

//i. element.textContent :- It can get or set the context of an element. => It includes hidden text (like <span style="display:none")=> It does not parse HTML tags.

// const box=document.getElementById("box");
// console.log(box);
// console.log("Using textContent :-", box.textContent);
// box.textContent= "New text 'Hello JavaScript'";
// console.log(box.textContent);

// // ii. element.innerText :- Similar to textContent, but exclude the hidden text => Takes CSS styles into consideration (like display:none).
// console.log("Using innerText :-", box.innerText);
// box.innerText = "<p>Updated</p> content";
// console.log(box.innerText);.

// // iii. element.innerHTML :- Gets or set the HTML context of an element. => Parses and renders HTML tags.

// console.log("Using innerHTML :-", box.innerHTML);
// box.innerHTML= "<p>Updated</p> content";
// console.log(box.innerHTML);

//B. Changing Attributes :-

//i. element.setAttribute(attr, value) :- Sets a new attribute or update the existing one.

// const pic= document.getElementById("pic");
// pic.setAttribute("src", "facebook.png");
// pic.setAtrribute("alt", "facebook");
// pic.setAttribute("id", "newID");

// // ii. elememnt.getAtrribute(attr):- Returns the value of that special attribute.

// console.log(pic.getAtrribute("src"));
// console.log(pic.getAtrribute("src"));

// console.log(pic.getAtrribute("src"));

// / iii. element.removeAttribute(attr) :- Removes the special attribute.
// pic.removeAttribute("height");
// console.log(pic.getAttribute("height"));

// C. Changing Styles :-

// element.style.property :- You can directly modify inline CSS using .style object. => Use camelCase for property (e.g. backgroundColor, fontSize).
// const box=document.getElementById("box");
// // console.log(box.style);
// box.style.color="blue";
// box.style.backgroundColor = "lightgreen";
// box.style.border= "1px solid black";
// console.log(box.style);

//Alternatively:
// const obj ={
// color:"blue",
// backgroundColor:"lightgreen",
// border: "1px solid black",
//};


// D. Adding / Removing Classes:- 

// i. element.classList.add("className") :- Add a class to the element.
// ket box=document.getElementById("box");
// box.classList.add("box");
// box.classList.add("box-box");

// // ii. element.classList.remove("className"):- Remove the class.
// box.classList.remove("box", "box-box");

// // iii. element.classList.toggle("className") :- Adds the class if the class doesn't exist, and removes the class if it already exists. => This is useful when you want to create something like dark node and light node.
// box.classList.toggle("dark-mode");
// box.classList.toggle("dark-mode");

// // iv. element.classList.contains("className"):- It will give true if class is present and false if class is not present.
// if (box.classList.contains("ligh")){
//     console.log("It is present");
//   else{
//      console.log("It is not present");
//}}

// console.log(box.classList.contains("ligh"));

// 5. Creating and Removing Elements :- DOM allows you to create, insert, remove and replace elements dynamically. 

// i.  document.createElement("tagName") :- Create a new element (not yet present in the DOM).

// const newPara= document.createElement("p");
// // newPara.textContent = "This is a new paragraph";

// // // // ii. element.appendChild(child) :- Adds the new child at the end of the parent element.

// const div=document.getElementById("div");
// div.appendChild(newPara);

// iii. element.insertBefore(newElement, existingChild) :- Inserts newElement before existingChild in a parent.
// const existingChild = document.querySelector("p");
// const h2= docuemnt.createElement("h2");
// h2.textContent = "This is good";
// div.insertBefore(h2, existingChild);
// // div.appendChild(h2);

// // iv. element.removeChild(child):- Removes a child node from the parent.
// div.removeChild(h2);

// // v. element.replaceChild(newChild, oldChild) :- Replace a existing child.
// const span= document.createElement("span");
// span.textContent = "This s will replace old paragrpah";
//div.replaceChild(span, newPara);

// // vi. element.prepend() :- Adds the content at the beginning. 
// const article= document.createElement("article");
// article.textContent="This is an article";
// div.prepend(article);

// Find the difference between append and appendChild.
// To create full example of what we have studied till now in DOM manipulation.

// let box=document.getElementById("box");
// let unordered= box.createElement("ul");
// box.appendChild(ul);


// let div=document.getElementById("div");
// let ul =document.createElement("ul");
// ul.textContent="This is a UL";
// div.appendChild(ul);

// for(let i=0;i<5;i++){
//     let li=document.createElement("li");
//     li.textContent=i;
//     ul.appendChild(li);
// }

// Event handling :- 

// i. addEventListener('event', callback) :- Attaches a listener to an element for an event.
// const bin= document.getElementById("btn");

// btn.addEventListener("click", function(){
// alert("Button Clicked");
// console.log("Button Clicked");
//}); 

// const btn= document.getElementById("btn");

//function hello(){
// alert("Button Clicked");
//console.log("Button Clicked");
//}

//btn.addEventListener("click", hello);

// // ii. removeEventListener('event',callback):- Removes a previously attached event listener. => It cannot remove unnamed events. => You must use a named function (not anonmyous) to remove it.
// btn.removeEventListener("click", hello);

// // iii. event.target :- It points out the element that triggered the event.
// btn.addEventListener("click", fucntion(event){
// console.log("Clicked element is:", event.target);
//})

// iv. event.preventDefault():-
// const form=document.getElementById("form");
// form.addEventListener("submit", function(e){
// e.preventDefault();
// console.log("Form submitted successful");
// });

// form events:-

// i. form.elements :- It is a property which will show as the collection of all the form controls.
// const form= document.getElementById("form");
// form.addEventListener("submit", (e) => {
    // e.preventDefault();
    // console.log("Form submitted successfully.");
    //})


// // input value:- Read the input values(We can get sr the current value of an input element using .value).
// email.value="john@example.com";
// console.log(email.value);

// password.value ="abcdef";
// console.log(password.value);

// // iii. input:- Fires every time the input is changed.

// email.addEventListener("input", function(){
//   console.log("Typing:", email.value);
//});

// // iv. change :- Fires up when input loses focus and the value is changed.
// email.addEventListener("change", function(){
// console.log("Email changed:", email.value); // e.target.value
//});


// v. focus :- Fires up when the input field is focussed.
// email.addEventListener("focus", fucntion () {
// console.log("Email input focussed");
//});

// password.addEventListener("focus", fucntion () {
// console.log("Password input focussed");
//});

// vi. blur:- Fires up when the input field of out of focus.
// email.addEventListener("blur", function (){
// console.log("User left email filled");
//});

// Password.addEventListener("blur", function (){
// console.log("User left password filled");
//});


// form.addEventListener("submit", function (e){
//     e.preventDefault();
//     const email=form.elements("email").value;
//     const name=form.elements("name").value;
//     alert( `Hello ${name}, we will contact you soon at ${email}.`);
// });


// Mouse Events:-

// const div=document.getElementById("box");

// Mouse click:-

// div.addEventListener("click", () => {
//     console.log("Mouse button clicked");
// });

// Mouse down:- 

// div.addEventListener("mousedown", () => {
//     console.log("Mouse clicked the div");
// });


// Mouse up:- Gets triggered when the mouse button is released.


// div.addEventListener("mouseup", () => {
//     console.log("Mouse is upon the div");
// });

//Mouse enter:- It is similiar to mouse over.

// div.addEventListener("mouseenter", () => {
//     console.log("Mouse entered the div");
// });

 
//Mouse over:- Gets triffered when the mouse has entered the div.

// div.addEventListener("mouseover", () => {
//     console.log("Mouse is over the div");
// });

// Mouse out :- Gets triggered when mouse has left the div.
// div.addEventListener("mouseout", () => {
//     console.log("Mouse is outside the div");
// });

// Mouse leave:- It is similar to mouse out.

// div.addEventListener("mouseleave", () => {
//     console.log("Mouse left the div");
// });

//Mouse move:- Gets triggered when mouse is moving inside the div.

// div.addEventListener("mousemove", () => {
//     console.log("Mouse is moving in the div");
// });

// Keyboard events:-

// setInterval and setTimeout:-

// setTimeout (() => {
//     console.log("This will get printed after 5 seconds");
// }, 5000);

// setInterval(() => {
// console.log("This will get printed after every 5 seconds");
// }, 5000);

// let count=0;
// const timer = setInterval(function (){
//     count++;
//     console.log("Count :", count);

//     if(count === 10){
//         alert('Time out');
//         clearInterval(timer);
//     }
// }, 1000);

// let listItems = ["velpandi", "sailash", "sriram", "ragul", "rajesh"];

// let i= 0;

// const timer = setInterval(function() {
//     if (i < listItems.length) {
//         let listItem = document.createElement("li");
//         listItem.textContent = listItems[i];
//         unordered.appendChild(listItem);
//         i++;
//     } else {
//         clearInterval(timer); 
//     }
// }, 2000);


// 1. Event Bubbling :-

// const outer = document.getElementById("grandparent");
// outer.addEventListener("click", () =>{
    // console.log("Outer div clicked");
    //});

// const middle= document.getElementById("parent");
// middle.addEventListener("click", (e) =>{
//     e.stopPropagation();
//     console.log("Middle div clicked!");
//     });

// const inner= document.getElementById("child");
// inner.addEventListener("click", (e) =>{
//     e.stopPropagation();
//     console.log("Inner div clicked!");
//     });


// 2. Event Capturing :-

// const outer=document.getElementById("grandparent");
// outer.addEventListener(
//     "click",
//      (e) => {
//        console.log("Outer div clicked");
//    },

//     {capture:true}
// );


// const middle=document.getElementById("parent");
// middle.addEventListener(
//     "click",
//      (e) => {
    //    console.log("Middle div clicked");
//    },

//     {capture:true}
//);


// const inner=document.getElementById("child");
// inner.addEventListener(
//     "click",
//      (e) => {
    //    console.log("Inner div clicked");
//    
//});



// Throttling and Debounce:-


//1. Debounce :- It is a technique which makes sure that a function is only called after a certain delay, and only once after the user stops triggering the event.

// Waits X-as after thr last event ebfore running the function.

// Most common cases are:-

//a. Search boxes
//b. Resizing Events
//c. Auto-saving after typing

// Higher order fucntion
// function debounce(fn, delay){
//  let timeout;
//  return function (...args){
//     clearTimeout(timeout);
//     timeout=setTimeout(() => fn.apply(this,args), delay);

//  };
// }

// const resultBox= document.getElementById("result");

// function search(e){
//     resultBox.textContent = `Searching for : ${e.target.value}`;
// }

// const debounceSearch = debounce(search,2000);
// document.getElementById("search").addEventListener("input", debounceSearch);

// 2. Throttle :- It ensures a function is only called once very X-as, no matter how many times the event fires.

// Common uses :-
//1. Scroll events
//2. Window resize
//3. Button span prevention


// Closure Function
// function throttle(fn, limit){
//     let previousTime=0;
//     return function (...args){
//         let currentTime=Date.now();

//         if(currentTime- previousTime >= limit){
//             previousTime=currentTime;
//             fn.apply(this,args);
//         }
//     };
// }

// function onScroll(){
//     console.log("Scroll event at", new Date().toLocaleTimeString());
// }

// window.addEventListener("scroll", throttle(onScroll,2000));
// window.addEventListener("resize", throttle(onScroll,2000));

// Resize:-
// window.addEventListener("resize", () => {
//     console.log("Resized");
// } );

// Javascript is single threaded- It can only do one task at a time.

//Event Loop :Refer GFG (high priority Interview Question)

// Asynchronous Code:


// // 1. Callbacks :- Callback functions.

// function fetchData(callback){
//     setTimeout(() => {
//        console.log("Data fetched");
//        callback();
//     },10000);
// }

// function displayData(){
//     console.log("Displaying data...");
// }

// fetchData(displayData);


// // 2. Promises :-

// function fetchData(){
//     return new Promise((res,rej) => {
//         setTimeout(() => {
//             const success=true;

//             if(success) res("Data loaded successfully");
//             else rej("Error loading data");
//         },2000);
//     });
// }

// fetchData()
//     .then((data) => console.log(data))
//     .catch((err) => console.log(err))
//     .finally();

// Example :-
// function fetchData(url){
//     return new Promise((resolve, reject) => {
//         fetch(url)
//          .then((response) => {
//             if(!response.ok){
//                 throw new Error("Network response was not ok");
//             }
//             return response.json();
//          })
//          .then((data) => resolve(data))
//          .catch((data) => reject(error));
//     });
// }

// const apiURL= "https://jsonplaceholder.typicode.com/posts";

// let loading=true;

//  fetchData(apiURL)
//       .then((data) => {
//         console.log(data);
//          // Map the titles to the UI
//          data.forEach((post) => {
//           const para1=document.createElement("p");
//           para1.textContent=`User ID: ${post.userId}`;

//           const para2=document.createElement("p");
//           para2.textContent=`ID: ${post.id}`;

          
//           const para3=document.createElement("p");
//           para3.textContent=`Title: ${post.title}`;

          
//           const para4=document.createElement("p");
//           para4.textContent=`Content: ${post.body}`;

//           postList.appendChild(para1);
//           postList.appendChild(para2);
//           postList.appendChild(para3);
//           postList.appendChild(para4);
//          });
           
//         })
//       .catch(error => {
//         const errorMsg=document.createElement("p");

        
//       });


//  fetchData(apiURL)
//       .then(data => {
         
         
//         // const postsDiv = document.getElementById("posts");
//         // postsDiv.innerHTML = "";

       
//         // data.slice(0, 5).forEach(post => {
//         //   const div = document.createElement("div");
//         //   div.innerHTML = `<h3>${post.title}</h3><p>${post.body}</p><hr>`;
//         //   postsDiv.appendChild(div);
//         // });
//       })
//       .catch(error => {
//         document.getElementById("posts").innerHTML = "Error: " + error.message;
//       });



// fetchData(apiURL)
//     .then((data) => {
//         console.log("Data fetched:", data);
//     })

//     .catch((error) => {
//         console.error("Error fetching data:", error);
//     });




// // 3. Async await :-

// function fetchData() {
//     return new Promise((res) => {
//         setTimeout(() =>{
//             res("Async/Await data loaded");
//         },2000);
//     });
// }

// async function loadData() {
    
//     console.log("Loading...");
//     const data=await fetchData();
//     console.log(data);
//     console.log("Request Completed");
// }


// loadData();


// //Example:

// async function fetchData(){
//     let response=await fetch("https://jsonplaceholder.typicode.com/todos");
//     let data=await response.json();
//     console.log(data);
// }

// fetchData();



// async function fetchData(){

//     try{
//         let response=await fetch("https://jsonplaceholder.typicode.com/todos");
//         let data=await response.json();
//         console.log(data);
//     } catch(error){
//         console.error("Error fetching data", error.message);
//     } finally{
//         console.log("Task completed");
//     }
// }



// fetchData();

// async function fetchData() {
//   try {
//     const response = await fetch("https://jsonplaceholder.typicode.com/todos");
//     const data = await response.json();
//     document.getElementById("output").innerText = JSON.stringify(data, null, 2);
//   } catch (error) {
//     document.getElementById("output").innerText = "Error fetching data!";
//   }
// }

// fetchData();




    // async function fetchData() {
    //   try {
    //     const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    //     const data = await res.json();
    //     const out = document.getElementById("output");
    //     out.innerHTML = "";

    //     for (let todo of data.slice(0, 10)) {
    //       out.innerHTML += `<div style="background:${todo.completed ? 'lightgreen' : 'lightcoral'};margin:5px;padding:5px;">
    //         ${todo.title}
    //       </div>`;
    //     }
    //   } catch {    //  async function fetchData() {
    //   try {
    //     const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    //     const data = await res.json();
    //     const out = document.getElementById("output");
    //     out.innerHTML = "";

    //     for (let todo of data.slice(0, 10)) {
    //       out.innerHTML += `
    //         <div style="
    //           background:${todo.completed ? 'lightgreen' : 'lightcoral'};
    //           margin:10px;
    //           padding:15px;
    //           border:1px solid #ccc;
    //           border-radius:8px;
    //           box-shadow:0 2px 5px rgba(0,0,0,0.1);
    //           font-family:Arial;
    //         ">
    //           <b>Todo ${todo.id}:</b> ${todo.title}
    //         </div>`;
    //     }
    //   } catch {
    //     document.getElementById("output").innerText = "Error fetching data!";
    //   }
    // }

    // fetchData();
    //     out.innerText = "Error fetching data!";
    //   }
    // }

    // fetchData();




// Ways to handle errors in js.

// 1. try...catch (in Synchronous Code) :-(try...catch...finally)
// try{
//     //code that may throw some error
//     // let result=riskIperation();
//     let result=100;
//     console.log(result);
// } catch(error){
//     console.error("An error encountered", error.message);
//    } finally{
//     console.log("No matter whether try or catch executes but finally will definitely executes");
//    }


//2. throw statement:-

// function divide(a,b){
// if(b==0){
//  throw new Error("Cannot divide by zero");
//}
// return a/b;
//}

// console.log(divide(5,0));

//3. Handling error in Asynchronous code :-

// a. Callback with error first pattern:-
// function fetchData(callback){
//   setTimeout(() =>{
//        
//})
//}



















































































