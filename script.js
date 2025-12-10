// ToDo 1

// let myName = "Aluko Samuel";

// let department = "Medicine & Surgery";

// let level = 400;

// let greeting = "Hi, everyone... my name is " + myName;

// console.log(myName);
// console.log(department);
// console.log(level);
// console.log(greeting);

// ToDo 2

// let myName = "Aluko Samuel"; // string

// let level = 400; // number

// let haveHobby = true; // boolean (true OR false)

// ToDo 3

// let numberOne = 10;

// // To duplicate a line in VSCode, use Alt + Shift + down-arrow

// let numberTwo = 20;

// // Use DMAS
// // Addition
// let totalAdd = numberOne + numberTwo;

// // Subtraction
// let totatSubtract = numberTwo - numberOne;

// // Mulitiplication
// let totalMultiply = numberOne * numberTwo;

// // Division
// let totalDivide = numberTwo / numberOne;

// // Proper JS Output Method === console.log();

// console.log(totalAdd);
// console.log(totatSubtract);
// console.log(totalMultiply);
// console.log(totalDivide);

// ToDo 4

// // >= 80 ------ HOT
// // > 45 and < 80 ---- WARM
// // < 45 ----- COLD
// let patientTemperatureLevel = 51;

// if-else condition
// if (patientTemperatureLevel >= 80) {
//   console.log("THE PATIENT'S BODY TEMPERATURE IS HOT");
// } else if (patientTemperatureLevel > 45 && patientTemperatureLevel < 80) {
//   console.log("THE PATIENT'S BODY TEMPERATURE IS WARM");
// } else {
//   console.log("THE PATIENT'S BODY TEMPERATURE IS COLD");
// }

// // Using the TERNARY OPERATOR -  A one line method that still behaves like an if-else conditional

// let result = patientTemperatureLevel >= 50 ? "THAT'S HOT" : "THAT'S COLD";
// console.log(result);

// FOR LOOP

// for (let i = 1; i < 11; i++) {
//   console.log("Frontend Class " + i);
// }

// WHILE LOOP
// let n = 0;
// let x = 0;

// while (n <= 3) {
//   n++; // increment of 1 so n becomes 1 during the first loop
//   x += n; // take the value of n and add it to the former value of x and set the total to x
//   // that is ----- x's new value = x's old value + n
//   console.log(n, x);
// }

// DO...WHILE LOOP

// let i = 0;
// do {
//   i += 1; // i's new value = i's old value + 1
//   console.log(i);
// } while (i < 5);

// FOR...OF LOOP
// const arr = [1, 2, 3, 5, 7, "Timi", "Tolu", "James", "Oladapo", true, false];

// for (const i of arr) {
//   console.log(i);
// }

// FOR...IN LOOP

// let obj = {
//   name: "timi",
//   age: 10,
//   school: "unilorin",
// };

// for (const key in obj) {
//   if (obj.hasOwnProperty(key)) {
//     console.log(`${key}: ${obj[key]}`);
//   }
// }

// declaration, expression,calling functions & throwing output, arrow functions, default parameters, rest parameters, callback functions for asynchronous operations as well as higher order functions.

// Declaration
// function myName(age) {
//   let name = "Tolu";
//   return `${name} is ${age} years old`;
// }
// console.log(myName(15));

//Expression
// const total = function addNumbers(num1, num2) {
//   return num1 + num2;
// };

// Calling and throwing output from functions
// console.log(total(10, 20));

// Arrow Functions
// let totalAddition = (num1, num2) => {
//   // structure/makeup of the function
//   return num1 + num2;
// };

// console.log(totalAddition(30));

// Default Parameters
// let totalSubtraction = (num2, num1) => {
//   num1 = typeof num1 !== "undefined" ? num1 : 15;
//   // structure/makeup of the function
//   return num2 - num1;
// };
// console.log(totalSubtraction(20));

//NaN - Not a Number

// Rest Parameters "..."
// function multiply(multiplier, ...theArgs) {
//   // theArgs = [1, 2, 3]
//   return theArgs.map((x) => multiplier * x);
// }

// console.log(multiply(2, 1, 2, 3));

// Args = Arguments

// ASYNC
// function fetchData(callback) {
//   console.log("Fetching data...");
//   // Simulate an asynchronous operation (e.g., network request)
//   setTimeout(() => {
//     const data = "This is the fetched data.";
//     console.log("Data fetched.");
//     callback(data); // Execute the callback with the fetched data
//   }, 5000); // Simulate a 5-second delay
// }

// function processData(result) {
//   console.log("Processing data:", result);
// }

// console.log("Program started.");
// fetchData(processData); // Call fetchData and pass processData as the callback
// console.log("Program continues execution (non-blocking).");

// Higher Order Functions
// function sayHello(name) {
//   return "Hello, " + name;
// }

// function greeting(helloMessage, name) {
//   console.log(helloMessage("Timi") + name);
// }

// Pass `sayHello` as an argument to `greeting` function
// greeting(sayHello, " how are you?!");

// ARRAYS
// const names = [
//   "Timi",
//   "Tolu",
//   "James",
//   "Oladapo",
//   "Sirius",
//   "Praise",
//   12,
//   false,
//   99,
//   undefined,
//   null,
//   {
//     name: "Segun",
//     age: 25,
//   },
// ];

// console.log(names.indexOf("Praise"));

// OBJECTS
// let myObject = {
//   name: "Timi",
//   darkAndTall: true,
//   level: 400,
//   role: "Tutor",
//   true: "yes, he says the truth"
// };

// console.log(myObject.level);

// const result = Object.keys(myObject);
// const result = Object.values(myObject);

// Object.freeze(myObject);

// myObject.level = 600;

// console.log(myObject.level);

// let myBtn = document.querySelector(".intro button");
// // console.log(nextgenmed);

// myBtn.addEventListener("click", () => {
//   document.getElementById("nextgenmed").innerText = "Mr Samuel Aluko";
//   document.getElementById("nextgenmed").style.color = "green";
// });

// TODO

// loop from 1 to 20 and log only even numbers

// for (let i = 1; i <= 20; i++) {
//   // write a code that only outputs even numbers
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

// create a function that outputs hello with several names passed to it

// function greetUser(name) {
//   return `Hello, ${name}`;
// }

// console.log(greetUser("Timi"));
// console.log(greetUser("James"));
// console.log(greetUser("Tolu"));
// console.log(greetUser("Tobi"));
// console.log(greetUser("Praise"));

// create an array of fruits and perform the following:

// let fruitsArray = ["apple", "banana"];
// // add orange to the fruitsArray
// fruitsArray.push("orange");
// // remove banana from the array
// // fruitsArray.splice(1, 1);

// fruitsArray.forEach((fruit) => {
//   console.log(fruit);
// });

// create an object of a car with properties like color, model, year.

// let car = {
//   brand: "Toyota",
//   model: "Camry",
//   year: 2020,
// };

// car.color = "blue";

// console.log(car.model);

// let myBtn = document.getElementById("btn");

// let myText = document.getElementById("text");

// myBtn.addEventListener("click", () => {
//   myText.innerText = "You clicked me!";
//   myText.style.color = "green";
// });

// let form = document.getElementById("form");

// let formElements = form.elements;

// let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const firstName = formElements.firstname.value.trim();
//   const lastName = formElements.lastname.value.trim();
//   const email = formElements.email.value.trim();
//   const phone = formElements.phone.value.trim();
//   const date = formElements.date.value.trim();
//   const time = formElements.time.value.trim();
//   const reason = formElements.reason.value.trim();

//   if (
//     !firstName ||
//     !lastName ||
//     !email ||
//     !phone ||
//     !date ||
//     !time ||
//     !reason
//   ) {
//     alert("please fill in all the fields!.");
//   }

//   if (regex.test(email)) {
//     // If validation passes:
//     alert("welldone, you are in!");
//     localStorage.setItem("name", firstName);
//     form.reset();
//   } else {
//     alert("please fill in a valid email address!");
//     return;
//   }
//   localStorage.getItem("name");
// });

// LOCAL STORAGE
// localStorage.setItem("name", "Timi");
// localStorage.setItem("level", "400");
// localStorage.setItem("surname", "Aluko");
// localStorage.setItem("height", "6'1");
// localStorage.getItem("name");
// localStorage.removeItem("name");
// localStorage.clear();

// if (localStorage.getItem("name")) {
//   console.log("User’s name has been saved in the localStorage.");
// } else {
//   console.log("name can't be found");
// }

let slideIndex = 0;
showSlides();

function showSlides() {
  let i;
  let slides = document.getElementsByClassName("testimonial");

  // slides = [test1, test2, test3, test4, test5]

  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;

  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 5000); // changes image every 5 seconds or 5000 milliseconds.
}

// setTimeout(function you want to set the timeout on, time you prefer in milliseconds)

window.addEventListener("scroll", () => {
  document
    .querySelector("header")
    .classList.toggle("window-scroll", window.scrollY > 0);
});

// Show/hide button on scroll

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.onscroll = function () {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
};

// Scroll to top when button is clicked
scrollTopBtn.addEventListener("click", function () {
  document.body.scrollTop = 0; // for Safari
  document.documentElement.scrollTop = 0; // for Chrome, Firefox, Internet Explorer , Opera Mini
});

// Form functionality
let form = document.getElementById("form");
let formElements = form.elements;

let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const firstName = formElements.firstname.value.trim();
  const lastName = formElements.lastname.value.trim();
  const email = formElements.email.value.trim();
  const phone = formElements.phone.value.trim();
  const date = formElements.date.value.trim();
  const time = formElements.time.value.trim();
  const reason = formElements.reason.value.trim();

  if (
    !firstName ||
    !lastName ||
    !email ||
    !phone ||
    !date ||
    !time ||
    !reason
  ) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please fill in all fields to ensure your appointment gets booked!",
      confirmButtonText: "OK",
    });
    return;
  }

  if (regex.test(email)) {
    Swal.fire({
      icon: "success",
      title: "Appointment Booked!",
      html: `Thanks for booking an appointment with us, ${firstName} ${lastName}.<br><br>We'll reach out to you soon!`,
      confirmButtonText: "OK",
    });
    form.reset();
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please fill in a valid email address!",
      confirmButtonText: "OK",
    });
    return;
  }
});

// Mobile Header
const menu = document.getElementById("menu");

// Open the mobile header
let openBtn = document.getElementById("openBtn");
openBtn.addEventListener("click", () => {
  menu.classList.add("active");
});

// Close the mobile header
let closeBtn = document.getElementById("closeBtn");
closeBtn.addEventListener("click", () => {
  menu.classList.remove("active");
});

// Close the mobile header when a link is clicked

const mediaQuery = window.matchMedia("(max-width: 900px)");

// function to run when the query matches

function handleMediaQuery(e) {
  if (e.matches) {
    const links = document.querySelectorAll("#menu a");
    links.forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("active");
      });
    });
    menu.addEventListener("click", () => {
      menu.classList.remove("active");
    });
  }
}

// initial check
handleMediaQuery(mediaQuery);

// listen for changes
mediaQuery.addEventListener("change", handleMediaQuery);
