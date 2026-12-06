document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      if (e.repeat) return;
      keyboard.SPACE = true;
      world.character.startAttack();
    }
    if (e.code === "ArrowLeft") keyboard.LEFT = true;
    if (e.code === "ArrowRight") keyboard.RIGHT = true;
    if (e.code === "ArrowUp") keyboard.UP = true;
    if (e.code === "ArrowDown") keyboard.DOWN = true;
});

document.addEventListener("keyup", (e) => {
    if (e.code === "Space") keyboard.SPACE = false;
    if (e.code === "ArrowLeft") keyboard.LEFT = false;
    if (e.code === "ArrowRight") keyboard.RIGHT = false;
    if (e.code === "ArrowUp") keyboard.UP = false;
    if (e.code === "ArrowDown") keyboard.DOWN = false;
});
