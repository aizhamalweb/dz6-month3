const textarea = document.getElementById("text");
const used = document.getElementById("used");
const left = document.getElementById("left");

const limit = 20;

textarea.addEventListener("input", () => {
    const count = textarea.value.length;
    used.textContent = count;
    left.textContent = limit - count;
});