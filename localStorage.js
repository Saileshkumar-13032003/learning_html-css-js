let task = [];
//setItem:- sets the value in local storage
localStorage.setItem(task, "localStorage Class");

// localStorage.setItem(obj, { name: "Sailesh", id: 1 });

// getItem:- Gets the value from the local storage
console.log(localStorage.getItem(task));

// removeItem:- Removes a particular value from the local storage
localStorage.removeItem(task);

// clear:- Removes all values from the local storage
localStorage.clear();

//Adding multiple values to the local storage

localStorage.setItem("name", "Sailesh");
localStorage.setItem("id", 1);
localStorage.setItem("profession", "FSD");

let details = {
  name: "ABC",
  company: "XYZ",
};

localStorage.setItem("details", JSON.stringify(details));

console.log(localStorage.getItem("details"));

localStorage.removeItem("id");

localStorage.clear();

names = ["hari", "abhishek", "jai"];
localStorage.setItem("names", names);

sessionStorage.setItem("name", "Sailesh");
