/**
 * Handles movement and attack keys while the game screen is open.
 * @param {KeyboardEvent} e - The key that was pressed.
 */
document.addEventListener('keydown', (e) => {
   if (!world || gameSection.classList.contains('isHidden')) return;
   handleMovementKeyDown(e);
   handleBubbleAttackKeyDown(e);
   handleSlapAttackKeyDown(e);
});

/**
 * Clears the matching key state when the player releases a key.
 * @param {KeyboardEvent} e - The key that was released.
 */
document.addEventListener('keyup', (e) => {
   if (e.code === 'Space') keyboard.SPACE = false;
   if (e.code === 'ArrowLeft') keyboard.LEFT = false;
   if (e.code === 'ArrowRight') keyboard.RIGHT = false;
   if (e.code === 'ArrowUp') keyboard.UP = false;
   if (e.code === 'ArrowDown') keyboard.DOWN = false;
   if (e.code === 'KeyD') keyboard.D = false;
   if (e.code === 'KeyS') keyboard.S = false;
});

/**
 * Marks the pressed arrow key as held down so Sharkie can swim.
 * @param {KeyboardEvent} e - The keydown event.
 */
function handleMovementKeyDown(e) {
   if (e.code === 'ArrowLeft') keyboard.LEFT = true;
   if (e.code === 'ArrowRight') keyboard.RIGHT = true;
   if (e.code === 'ArrowUp') keyboard.UP = true;
   if (e.code === 'ArrowDown') keyboard.DOWN = true; 
}

/**
 * Starts a regular bubble attack with Space or a poison bubble attack with D if Sharkie has poison. Ignores repeated key presses.
 * @param {KeyboardEvent} e - The keydown event.
 */
function handleBubbleAttackKeyDown(e) {
   if (e.code === 'KeyD') {
      if (e.repeat) return;
      keyboard.D = true;
      if (world.character.poison > 0) world.character.startAttack(e);
   }
   if (e.code === 'Space') {
      if (e.repeat) return;
      keyboard.SPACE = true;
      world.character.startAttack(e);
   }
}

/**
 * Starts a tail slap when the player presses S. Ignores repeated key presses.
 * @param {KeyboardEvent} e - The keydown event.
 */
function handleSlapAttackKeyDown(e) {
   if (e.code === 'KeyS') {
      if (e.repeat) return;
      keyboard.S = true;
      world.character.startAttack(e);
   }
}