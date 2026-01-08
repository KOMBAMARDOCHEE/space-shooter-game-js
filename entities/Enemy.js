function Enemy(x, y) {
  this.x = x;
  this.y = y;
  this.width = 30;
  this.height = 20;
  this.speed = 1 + Math.random();
}