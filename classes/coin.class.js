class Coin extends DrawableObject {
   height = 40;
   width = 40;
   collisionOffsetX = 0;
   collisionOffsetY = 0;
   collisionOffsetWidth = 0;
   collisionOffsetHeight = 0;
   swingDuration = 1200;

   COIN_IMAGES = [
      'img/marcadores/coins/frame1.png',
      'img/marcadores/coins/frame2.png',
      'img/marcadores/coins/frame3.png',
      'img/marcadores/coins/frame4.png',
   ];

   /**
    * Loads and positions a collectible coin.
    * @param {number} x - Horizontal position in the level, in pixels.
    * @param {number} y - Vertical position in the level, in pixels.
    */
   constructor(x, y) {
      super().loadImage('img/marcadores/coins/frame1.png');
      this.x = x;
      this.y = y;
   }

   /**
    * Draws the coin with a gentle turn around its centre.
    * @param {CanvasRenderingContext2D} ctx - The canvas drawing context.
    */
   draw(ctx) {
      let progress = (performance.now() + this.x * 2) / this.swingDuration;
      let swing = (1 + Math.cos(progress * 2 * Math.PI)) / 2;
      let drawWidth = this.width * (0.65 + swing * 0.35);
      let drawX = this.x + (this.width - drawWidth) / 2;
      ctx.drawImage(this.img, drawX, this.y, drawWidth, this.height);
   }
}
