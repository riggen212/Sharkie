class EnemyHealthBar {
   width;
   height;
   offsetY;

   /**
    * Sets the dimensions and vertical placement of an enemy health bar.
    * @param {number} width - Bar width in canvas pixels.
    * @param {number} height - Bar height in canvas pixels.
    * @param {number} offsetY - Vertical offset relative to the enemy sprite.
    */
   constructor(width, height, offsetY) {
      this.width = width;
      this.height = height;
      this.offsetY = offsetY;
   }

   /**
    * Draws the remaining health above a living enemy.
    * @param {CanvasRenderingContext2D} ctx - The canvas drawing context.
    * @param {MovableObject} enemy - The enemy whose health is displayed.
    */
   draw(ctx, enemy) {
      if (enemy.isDead()) return;
      const x = enemy.x + (enemy.width - this.width) / 2;
      const y = Math.max(4, enemy.y + this.offsetY);
      const healthRatio = Math.min(enemy.hp / enemy.maxHp, 1);
      ctx.save();
      ctx.fillStyle = '#181329';
      ctx.fillRect(x, y, this.width, this.height);
      ctx.fillStyle = '#ff6276';
      ctx.fillRect(x + 2, y + 2, (this.width - 4) * healthRatio, this.height - 4);
      ctx.restore();
   }
}
