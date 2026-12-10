const button = document.getElementById("counter");
const countEl = document.getElementById("count");

let count = 0;

button.addEventListener("click", () => {
  count += 1;
  countEl.textContent = String(count);
});
