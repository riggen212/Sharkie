class Bubble extends MovableObject {
   height = 45;
   width = 45;
   speed = 5;
   damage = 50;

   collisionOffsetX = 0;
   collisionOffsetY = 0;
   collisionOffsetWidth = 0;
   collisionOffsetHeight = 0;

   bubbleMovementInterval;
   directionFlipped;

   /**
    * Places a bubble on the side Sharkie is facing and starts its movement.
    * @param {string} imagePath - The path to the bubble image.
    * @param {number} x - Sharkie's horizontal position in pixels.
    * @param {number} y - Sharkie's vertical position in pixels.
    * @param {boolean} directionFlipped - Whether the bubble moves to the left.
    */
   constructor(imagePath, x, y, directionFlipped) {
      super().loadImage(imagePath);
      this.directionFlipped = directionFlipped;
      this.x = directionFlipped ? x + (300 - 240 - 45) : x + 240;
      this.y = y + 170;
      this.startBubbleAttack(this.directionFlipped);
   }

   /**
    * Starts the timer that moves the bubble in its chosen direction.
    * @param {boolean} directionFlipped - Whether the bubble moves to the left.
    */
   startBubbleAttack(directionFlipped) {
      this.movementIntervalId = setInterval(() => {
         if (directionFlipped) this.moveLeft();
         else this.moveRight();
      }, 1000 / 25);
   }
}
