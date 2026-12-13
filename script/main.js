const c = document.getElementById("c");
c.width = 1200; c.height = 800;
const ctx = c.getContext("2d");

const fullscreen = document.getElementById("fullscreen");
fullscreen.addEventListener("click", () => {
  c.requestFullscreen();
})

window.onkeydown = function(e) {
  if(e.keyCode == 32 && e.target == document.body) {
      e.preventDefault();
      return false;
  }
};

const game = new Game({
  size: [c.width, c.height]
});
new Player({});
game.buildBuildings();
const step = 1000 / 60;
const max = 100;
let then = null;
let accumulator = 0;
function update(now) {
  requestAnimationFrame(update);
  if (then === null) then = now;
  const elapsed = Math.min(now - then, max);
  then = now;
  accumulator += elapsed;
  while (accumulator >= step) {
    game.update();
    accumulator -= step;
  }
  ctx.clearRect(0, 0, c.width, c.height);
  game.draw();
}
requestAnimationFrame(update);
