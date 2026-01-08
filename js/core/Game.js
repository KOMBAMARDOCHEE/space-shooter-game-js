const Game = {
  canvas: document.getElementById("gameCanvas"),
  ctx: null,
  player: null,
  bullets: [],
  enemies: [],

  start() {
    document.getElementById("menu").style.display = "none";
    this.canvas.style.display = "block";

    this.ctx = this.canvas.getContext("2d");
    this.player = new Player();
    State.running = true;
    this.loop();
    this.spawnEnemies();
  },

  shoot() {
    this.bullets.push(new Bullet(this.player.x + 18, this.player.y));
  },

  spawnEnemies() {
    setInterval(() => {
      if (State.running)
        this.enemies.push(new Enemy(Math.random() * 370, 0));
    }, 1000);
  },

  loop() {
    if (!State.running) return;

    this.bullets.forEach(b => b.y -= b.speed);
    this.enemies.forEach(e => e.y += e.speed);

    this.bullets.forEach(b => {
      this.enemies.forEach((e, i) => {
        if (CollisionSystem.check(b, e)) {
          State.score++;
          this.enemies.splice(i, 1);
        }
      });
    });

    RenderSystem.render();
    requestAnimationFrame(() => this.loop());
  }
};