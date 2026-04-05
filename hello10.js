let secret = Math.floor(Math.random() * 5) + 1;
let guess = parseInt(prompt("Guess number (1-5)"));

if (guess == secret) {
  console.log("You Win 🎉");
} else if (guess > secret) {
  console.log("Too High ⬆️");
} else {
  console.log("Too Low ⬇️");
}

let el = document.getElementById("title");

el.innerText = "You are awesome 😄";
el.style.color = "green";