class BubbleAttack extends Bubble {
   /**
    * Creates a regular bubble next to Sharkie and starts its movement.
    * @param {number} x - Sharkie's horizontal position in pixels.
    * @param {number} y - Sharkie's vertical position in pixels.
    * @param {boolean} directionFlipped - Whether the bubble moves to the left.
    */
   constructor(x, y, directionFlipped) {
      super('img/sharkie/attack/bubbleTrap/bubble.png', x, y, directionFlipped);
   }
}
