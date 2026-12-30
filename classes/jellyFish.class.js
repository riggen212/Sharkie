class Jelly extends MovableObject {
   height = 120;
   width = 120;
   stopY = -121;
   collisionOffsetX = 5;
   collisionOffsetY = 14;
   collisionOffsetWidth = 20;
   collisionOffsetHeight = 30;

   world;
   hp = 150;

   JELLY_IMAGES = ['img/2_enemy/2_jelly_fish/Regular damage/lila 1.png', 'img/2_enemy/2_jelly_fish/Regular damage/lila 2.png', 'img/2_enemy/2_jelly_fish/Regular damage/lila 3.png', 'img/2_enemy/2_jelly_fish/Regular damage/lila 4.png'];

   JELLY_HURT_IMAGES = ['img/2_enemy/2_jelly_fish/Regular damage/yellow 1.png', 'img/2_enemy/2_jelly_fish/Regular damage/yellow 2.png', 'img/2_enemy/2_jelly_fish/Regular damage/yellow 3.png', 'img/2_enemy/2_jelly_fish/Regular damage/yellow 4.png'];

   JELLY_AFTER_HURT_IMAGES = [];

   JELLY_DEAD_IMAGES = ['img/2_enemy/2_jelly_fish/Dead/Lila/l1.png', 'img/2_enemy/2_jelly_fish/Dead/Lila/l2.png', 'img/2_enemy/2_jelly_fish/Dead/Lila/l3.png', 'img/2_enemy/2_jelly_fish/Dead/Lila/l4.png'];

   /**
    * Loads the jellyfish images and starts movement from a randomised position.
    * @param {number} x - Base horizontal position in pixels.
    * @param {number} y - Base vertical position in pixels.
    */
   constructor(x, y) {
      super().loadImage('img/2_enemy/2_jelly_fish/Regular damage/lila 1.png');
      this.loadImages(this.JELLY_IMAGES);
      this.loadImages(this.JELLY_DEAD_IMAGES);
      this.loadImages(this.JELLY_HURT_IMAGES);
      this.x = 850 + x + Math.random() * 500;
      this.y = y + Math.random() * 300;
      this.speed = 0.3 + Math.random() * 0.6;

      this.animate();
   }

   /** Starts the jellyfish movement and animation timers. */
   animate() {
      this.startMovementTimer();
      this.startAnimationTimer();
   }

   /** Starts the timer that moves the jellyfish left. */
   startMovementTimer() {
      this.movementIntervalId = setInterval(() => {
         this.moveLeft();
      }, 1000 / 60);
   }

   /** Starts the timer that chooses the jellyfish animation for its current state. */
   startAnimationTimer() {
      this.animationIntervalId = setInterval(() => {
         if (this.isDead()) {
            this.stopAnimation(this.movementIntervalId);
            this.playDeadAnimation(this.JELLY_DEAD_IMAGES, this.stopY);
         } else if (this.isHurt()) {
            this.playHurtAnimation(this.JELLY_HURT_IMAGES);
         } else this.playSwimAnimation();
      }, 160);
   }

   /** Advances the jellyfish swimming animation. */
   playSwimAnimation() {
      this.animateObject(this.JELLY_IMAGES);
   }
}
