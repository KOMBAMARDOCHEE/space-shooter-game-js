const CollisionSystem = {
  check(bullet, enemy) {
    return bullet.x < enemy.x + enemy.width &&
           bullet.x + 5 > enemy.x &&
           bullet.y < enemy.y + enemy.height &&
           bullet.y + 10 > enemy.y;
  }
};