class PoisonBottle extends MovableObject {
   height = 80;
   width = 60;
   collisionOffsetX = 2.5;
   collisionOffsetY = 5;
   collisionOffsetWidth = 5;
   collisionOffsetHeight = 10;

   POISON_BOTTLE_IMAGES = [
    'img/4_marcadores/posión/dark - right.png'
   ];

   /**
    * Loads and positions a collectible poison bottle.
    * @param {number} x - Horizontal position in the level, in pixels.
    * @param {number} y - Vertical position in the level, in pixels.
    */
   constructor(x, y) {
      super().loadImage('img/4_marcadores/posión/dark - right.png');
      this.x = x;
      this.y = y;
   }
}
