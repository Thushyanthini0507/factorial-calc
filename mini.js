import { factorial } from "./mathModule.js";

function mul() {
  // event.preventDefault();

  const num = parseFloat(document.getElementById("enter-number").value.trim());
  const output = document.getElementById("output");
  //   let output = factorial(num);
  //   alert();
  if (num === "") {
    output.innerText = "enter the value";
    output.style.color = "red";
  } else if (num < 0) {
    output.innerText = "invalid input";
    output.style.color = "red";
  } else {
    output.innerText = "${output}";
  }
}

const from = document.getElementById("button");
from.addEventListener("submit", mul);
