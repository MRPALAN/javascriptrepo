// By ID
let el = document.getElementById("title");

// By querySelector (modern)
let el2 = document.querySelector("#title");
let btn = document.querySelector("button");

document.getElementById("title").innerText = "Welcome!";

let el = document.getElementById("title");

el.style.color = "red";
el.style.fontSize = "30px";

<button onclick="changeText()">Click</button>

function changeText() {
  document.getElementById("title").innerText = "Clicked!";
}

let btn = document.querySelector("button");

btn.addEventListener("click", function () {
  document.getElementById("title").innerText = "Clicked!";
});

function onLight() {
  document.getElementById("bulb").src = "bulb_on.png";
}

function offLight() {
  document.getElementById("bulb").src = "bulb_off.png";
}

<h1 id="text">Hello</h1>
<button id="btn">Click</button>

let btn = document.getElementById("btn");

btn.addEventListener("click", function () {
  document.getElementById("text").innerText = "Welcome!";
});

