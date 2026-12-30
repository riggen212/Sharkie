class Coin extends DrawableObject {
   height = 40;
   width = 40;
   collisionOffsetX = 0;
   collisionOffsetY = 0;
   collisionOffsetWidth = 0;
   collisionOffsetHeight = 0;

   COIN_IMAGES = [
      'img/4_marcadores/1_coins/1.png',
      'img/4_marcadores/1_coins/2.png',
      'img/4_marcadores/1_coins/3.png',
      'img/4_marcadores/1_coins/4.png',
   ];

   /**
    * Loads and positions a collectible coin.
    * @param {number} x - Horizontal position in the level, in pixels.
    * @param {number} y - Vertical position in the level, in pixels.
    */
   constructor(x, y) {
      super().loadImage('img/4_marcadores/1_coins/1.png');
      this.x = x;
      this.y = y;
   }
}
