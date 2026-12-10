// 1. Variables
const userName = "Shaik Rehaan";   // const = value never changes
let count = 0;                     // let = value can change

// 2. Function
function greet(person) {
  return "Hello, " + person + "!";
}

console.log(greet(userName));      // shows in the browser Console

// 3. DOM: find elements on the page
const message = document.getElementById("message");
const button = document.getElementById("btn");

// 4. Event: run code when the button is clicked
button.addEventListener("click", function () {
  count++;
  message.textContent = greet(userName) + " You clicked " + count + " times.";
});
