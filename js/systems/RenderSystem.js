const RenderSystem = {
  render() {
    const ctx = Game.ctx;
    ctx.clearRect(0, 0, 400, 500);

    ctx.fillStyle = "white";
    ctx.fillRect(Game.player.x, Game.player.y, 40, 20);

    Game.bullets.forEach(b =>
      ctx.fillRect(b.x, b.y, 5, 10)
    );

    ctx.fillStyle = "red";
    Game.enemies.forEach(e =>
      ctx.fillRect(e.x, e.y, 30, 20)
    );

    ctx.fillText("Score: " + State.score, 10, 20);
  }
};