// The design offers two grounds: Black vellum (default) and Bright vellum.
// The choice is kept in this browser and shared by every page.
const KEY = "iron-flame-ground";
const BRIGHT = "Bright vellum";
const BLACK = "Black vellum";
const listeners = new Set();

export function getGround() {
  try {
    return localStorage.getItem(KEY) === BRIGHT ? BRIGHT : BLACK;
  } catch (e) {
    return memory;
  }
}
let memory = BLACK;

export function onGroundChange(fn) {
  listeners.add(fn);
}

function setGround(g) {
  memory = g;
  try {
    localStorage.setItem(KEY, g);
  } catch (e) {}
  apply();
  listeners.forEach((fn) => fn(g));
}

const btn = document.createElement("button");
btn.type = "button";
btn.className = "ground-toggle";

function apply() {
  const bright = getGround() === BRIGHT;
  document.querySelectorAll(".root").forEach((r) => r.classList.toggle("g-vellum", bright));
  btn.textContent = bright ? "Black vellum" : "Bright vellum";
  btn.setAttribute("aria-label", bright ? "Switch to the black vellum ground" : "Switch to the bright vellum ground");
}

btn.addEventListener("click", () => setGround(getGround() === BRIGHT ? BLACK : BRIGHT));
document.body.appendChild(btn);
apply();
