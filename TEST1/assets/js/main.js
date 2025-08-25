const btn = document.getElementById("btn");
const h1 = document.getElementById("h1");

function sEndtext() {
  fetch("text.txt")
    .then((res) => res.text())
    .then((data) => console.log(data));
}
sEndtext();
