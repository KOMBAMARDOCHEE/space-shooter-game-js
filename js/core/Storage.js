const Storage = {
  getBestScore() {
    return localStorage.getItem("bestScore") || 0;
  },
  saveScore(score) {
    if (score > this.getBestScore()) {
      localStorage.setItem("bestScore", score);
    }
  }
};