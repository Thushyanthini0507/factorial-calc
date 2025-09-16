import { factorial } from "./mathModule.js";

function displayOutput(event) {
  event.preventDefault();

  const num = document.getElementById("enter-number").value;
  const output = document.getElementById("output");
  let result = factorial(parseFloat(num));

  if (num === "") {
    output.innerText = "enter a value";
    output.style.color = "red";
  } else if (isNaN(num) || num < 0) {
    output.innerText = "invalid number";
    output.style.color = "red";
  } else {
    output.innerText = result;
    output.style.color = "green";
  }
}

const form = document.getElementById("form");
form.addEventListener("submit", displayOutput);
