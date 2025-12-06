let opn = document.querySelector("#icons1");
let cancel = document.querySelector("#icons2");

let tl = gsap.timeline();

tl.to("#side", {
  right: 0,
  duration: 0.7,
});
tl.from("#side h4", {
  opacity: 0,
  x: 100,
  duration: 0.3,
  stagger: 0.1,
});
tl.from("#icons2", {
  opacity: 0,
  duration: 0.2,
});

tl.pause();

opn.addEventListener("click", () => {
  tl.play();
});
cancel.addEventListener("click", () => {
  tl.reverse();
});
