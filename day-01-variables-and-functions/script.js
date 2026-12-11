// 1. Variables
const userName = "Shaik Rehaan";   // const = value never changes
let count = 0;                     // let = value can change

// 2. Function
function greet(person) {
  return "Hello, " + person + "!";
}

console.log(greet(userName));

// 3. DOM: find elements on the page
const message = document.getElementById("message");
const button = document.getElementById("btn");
const resetButton = document.getElementById("reset");

// 4. Events: run code when buttons are clicked
button.addEventListener("click", function () {
  count++;
  message.textContent = greet(userName) + " You clicked " + count + " times.";
});

resetButton.addEventListener("click", function () {
  count = 0;
  message.textContent = "Counter reset. Click the button again.";
});