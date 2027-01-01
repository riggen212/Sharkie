class DrawableObject {
   x;
   y;
   height;
   width;
   img;
   imageCache = {};
   currentImage = 0;
   world;

   /**
    * Draws the current image at the object's position and size.
    * @param {CanvasRenderingContext2D} ctx - The canvas drawing context.
    */
   draw(ctx) {
      ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
   }

   /**
    * Clears the specified interval timer.
    * @param {number} interval - The ID returned when the interval was started.
    */
   stopAnimation(interval) {
      clearInterval(interval);
   }

   /**
    * Loads an image as the object's current image.
    * @param {string} path - Path to the image.
    */
   loadImage(path) {
      this.img = new Image();
      this.img.src = path;
   }

   /**
    * Loads images into the cache so animations can reuse them.
    * The list callback loads one animation frame and stores it in the image cache.
    * @param {string[]} arr - Paths to the images to load.
    */
   loadImages(arr) {
      arr.forEach((e) => {
         let img = new Image();
         img.src = e;
         this.imageCache[e] = img;
      });
   }

   /**
    * Returns the collision rectangle from the object's position and offsets.
    * @returns {{x: number, y: number, width: number, height: number}} The collision rectangle.
    */
   getCollisionBounds() {
      return {
         x: this.x + this.collisionOffsetX,
         y: this.y + this.collisionOffsetY,
         width: this.width - this.collisionOffsetWidth,
         height: this.height - this.collisionOffsetHeight,
      };
   }

   /**
    * Draws a transparent outline around the collision area of supported objects.
    * @param {CanvasRenderingContext2D} ctx - The canvas drawing context.
    */
   drawFrame(ctx) {
      if (this instanceof Character || this instanceof Puffer || this instanceof BubbleAttack || this instanceof Coin || this instanceof Jelly || this instanceof PoisonBottle || this instanceof EndBoss) {
         const bounds = this.getCollisionBounds();
         ctx.beginPath();
         ctx.lineWidth = '2';
         ctx.strokeStyle = 'transparent';
         ctx.rect(bounds.x, bounds.y, bounds.width, bounds.height);
         ctx.stroke();
      }
   }
}
