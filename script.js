const eyes = document.querySelector(".eyes");
const head = document.querySelector(".head");
const ears = document.querySelector(".ears");
const nose = document.querySelector(".nose");
const snout = document.querySelector(".snout");

let cursorPos = { x: 0, y: 0 };
let windowWidth = window.innerWidth;
let windowHeight = window.innerHeight;

function definirTamaPantalla() {
  windowWidth = window.innerWidth;
  windowHeight = window.innerHeight;
}

function mouseMove(e) {
  cursorPos = { x: e.clientX, y: e.clientY };
  seguir();
}

const seguirCursor = (el, xrel, yrel) => {
  const box = el.getBoundingClientRect();
  const centerX = box.x + box.width / 2;
  const centerY = box.y + box.height / 2;

  const moveX = ((cursorPos.x - centerX) * 100) / windowWidth;
  const moveY = ((cursorPos.y - centerY) * 100) / windowHeight;

  el.style.transform = `translate(${moveX / xrel}px, ${moveY / yrel}px)`;
};

function seguir() {
  if (ears) seguirCursor(ears, 10, 10);
  if (head) seguirCursor(head, 6, 6);
  if (eyes) seguirCursor(eyes, 2, 2);
  if (snout) seguirCursor(snout, 1.5, 1.5);
  if (nose) seguirCursor(nose, 1.2, 1.2);
}

window.addEventListener("resize", definirTamaPantalla);
window.addEventListener("mousemove", mouseMove);
