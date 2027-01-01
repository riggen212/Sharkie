class Puffer extends MovableObject {
   height = 120;
   width = 120;
   healthBar = new EnemyHealthBar(60, 9, -10);
   stopY = -121;

   // Offsets read by the tail slap check.
   collisionOffsetX = 5;
   collisionOffsetY = 14;
   collisionOffsetWidth = 20;
   collisionOffsetHeight = 50;

   collisionTop = 8;
   collisionBottom = 88;

   world;
   isPuffedUp = false;

   PUFFER_IMAGES = ['img/enemy/pufferFish/swim/swim1.png', 'img/enemy/pufferFish/swim/swim2.png', 'img/enemy/pufferFish/swim/swim3.png', 'img/enemy/pufferFish/swim/swim4.png', 'img/enemy/pufferFish/swim/swim5.png'];

   PUFFER_HURT_IMAGES = ['img/enemy/pufferFish/transition/transition1.png', 'img/enemy/pufferFish/transition/transition2.png', 'img/enemy/pufferFish/transition/transition3.png', 'img/enemy/pufferFish/transition/transition4.png', 'img/enemy/pufferFish/transition/transition5.png'];

   // Top and bottom edges in the order of the inflation frames.
   PUFFER_HURT_COLLISION_EDGES = [[8, 88], [8, 88], [8, 88], [9, 96], [0, 110]];

   PUFFER_AFTER_HURT_IMAGES = ['img/enemy/pufferFish/bubbleSwim/bubbleswim1.png', 'img/enemy/pufferFish/bubbleSwim/bubbleswim2.png', 'img/enemy/pufferFish/bubbleSwim/bubbleswim3.png', 'img/enemy/pufferFish/bubbleSwim/bubbleswim4.png', 'img/enemy/pufferFish/bubbleSwim/bubbleswim5.png'];

   DEAD_IMAGES = ['img/enemy/pufferFish/die/dead1.png', 'img/enemy/pufferFish/die/dead2.png', 'img/enemy/pufferFish/die/dead3.png'];

   /**
    * Loads pufferfish images and starts movement from a randomised position.
    * @param {number} x - Base horizontal position in pixels.
    * @param {number} y - Base vertical position in pixels.
    */
   constructor(x, y) {
      super().loadImage('img/enemy/pufferFish/swim/swim1.png');
      this.loadImages(this.PUFFER_IMAGES);
      this.loadImages(this.PUFFER_HURT_IMAGES);
      this.loadImages(this.PUFFER_AFTER_HURT_IMAGES);
      this.loadImages(this.DEAD_IMAGES);
      this.x = 700 + x + Math.random() * 500;
      this.y = y + Math.random() * 220;
      this.speed = 0.3 + Math.random() * 0.5;

      this.startLeftMovementTimer();
      this.startAnimationTimer();
   }

   /**
    * Starts the timer that chooses an animation based on the pufferfish's state.
    * The timer callback chooses the pufferfish animation for its current state.
    */
   startAnimationTimer() {
      this.animationIntervalId = setInterval(() => {
         if (this.isDead()) {
            this.stopAnimation(this.movementIntervalId);
            this.playDeadAnimation(this.DEAD_IMAGES, this.stopY);
         } else if (this.isHurt()) {
            this.handleHurtAnimation();
         } else if (this.isPuffedUp) {
            this.playPuffedSwimAnimation();
         } else this.playSwimAnimation();
      }, 160);
   }

   /** Advances the hurt animation and updates the collision edges for that frame. */
   handleHurtAnimation() {
      const [top, bottom] = this.PUFFER_HURT_COLLISION_EDGES[this.hurtImage];
      this.playHurtAnimation(this.PUFFER_HURT_IMAGES);
      this.collisionTop = top;
      this.collisionBottom = bottom;
      this.isPuffedUp = true;
   }

   /** Advances the puffed-up swimming animation and sets its full collision height. */
   playPuffedSwimAnimation() {
      this.animateObject(this.PUFFER_AFTER_HURT_IMAGES);
      this.collisionTop = 0;
      this.collisionBottom = 120;
   }

   /**
    * Returns the collision rectangle for the current inflation state.
    * @returns {{x: number, y: number, width: number, height: number}} The collision rectangle.
    */
   getCollisionBounds() {
      return {
         x: this.x + 4,
         y: this.y + this.collisionTop,
         width: 107,
         height: this.collisionBottom - this.collisionTop,
      };
   }

   /** Advances the regular pufferfish swimming animation. */
   playSwimAnimation() {
      this.animateObject(this.PUFFER_IMAGES);
   }
}
