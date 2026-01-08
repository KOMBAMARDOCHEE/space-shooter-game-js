document.addEventListener("keydown", e => {
  if (!State.running) return;
  if (e.key === "ArrowLeft") Game.player.x -= 10;
  if (e.key === "ArrowRight") Game.player.x += 10;
  if (e.key === " ") Game.shoot();
});