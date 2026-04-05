const title = document.getElementById("title");
const msg = document.getElementById("msg");
const el = document.getElementById("someElement"); // 👈 define your target

if (title) title.innerText = "Welcome 😄";
if (msg) msg.style.color = "green";

if (el) {
  el.style.color = "purple";
  el.style.fontSize = "30px";
}