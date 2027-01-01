class Jelly extends MovableObject {
   height = 120;
   width = 120;
   healthBar = new EnemyHealthBar(60, 9, -10);
   stopY = -121;
   collisionOffsetX = 5;
   collisionOffsetY = 14;
   collisionOffsetWidth = 20;
   collisionOffsetHeight = 30;
   attacking = false;
   touchingCharacter = false;
   attackImage = 0;

   world;
   maxHp = 150;
   hp = this.maxHp;

   JELLY_IMAGES = ['img/enemy/jellyFish/regularDamage/lila1.png', 'img/enemy/jellyFish/regularDamage/lila2.png', 'img/enemy/jellyFish/regularDamage/lila3.png', 'img/enemy/jellyFish/regularDamage/lila4.png'];

   JELLY_HURT_IMAGES = ['img/enemy/jellyFish/regularDamage/yellow1.png', 'img/enemy/jellyFish/regularDamage/yellow2.png', 'img/enemy/jellyFish/regularDamage/yellow3.png', 'img/enemy/jellyFish/regularDamage/yellow4.png'];

   JELLY_ATTACK_IMAGES = ['img/enemy/jellyFish/superDangerous/pink1.png', 'img/enemy/jellyFish/superDangerous/pink2.png', 'img/enemy/jellyFish/superDangerous/pink3.png', 'img/enemy/jellyFish/superDangerous/pink4.png'];

   JELLY_DEAD_IMAGES = ['img/enemy/jellyFish/dead/lila/l1.png', 'img/enemy/jellyFish/dead/lila/l2.png', 'img/enemy/jellyFish/dead/lila/l3.png', 'img/enemy/jellyFish/dead/lila/l4.png'];

   /**
    * Loads the jellyfish images and starts movement from a randomised position.
    * @param {number} x - Base horizontal position in pixels.
    * @param {number} y - Base vertical position in pixels.
    */
   constructor(x, y) {
      super().loadImage('img/enemy/jellyFish/regularDamage/lila1.png');
      this.loadImages(this.JELLY_IMAGES);
      this.loadImages(this.JELLY_DEAD_IMAGES);
      this.loadImages(this.JELLY_HURT_IMAGES);
      this.loadImages(this.JELLY_ATTACK_IMAGES);
      this.x = 850 + x + Math.random() * 500;
      this.y = y + Math.random() * 300;
      this.speed = 0.3 + Math.random() * 0.6;

      this.startLeftMovementTimer();
      this.startAnimationTimer();
   }

   /**
    * Starts the timer that chooses the jellyfish animation for its current state.
    * The timer callback chooses the jellyfish animation for its current state.
    */
   startAnimationTimer() {
      this.animationIntervalId = setInterval(() => {
         if (this.isDead()) {
            this.stopAnimation(this.movementIntervalId);
            this.playDeadAnimation(this.JELLY_DEAD_IMAGES, this.stopY);
         } else if (this.isHurt()) {
            this.playHurtAnimation(this.JELLY_HURT_IMAGES);
         } else if (this.attacking) {
            this.playAttackAnimation();
         } else this.playSwimAnimation();
      }, 160);
   }

   /** Advances the jellyfish swimming animation. */
   playSwimAnimation() {
      this.animateObject(this.JELLY_IMAGES);
   }

   /**
    * Starts a sting when Sharkie first touches the jellyfish.
    * @param {boolean} isTouching - Whether Sharkie currently overlaps the jellyfish.
    * @returns {boolean} True when a new sting starts.
    */
   checkCharacterContact(isTouching) {
      const newContact = isTouching && !this.touchingCharacter;
      this.touchingCharacter = isTouching;
      if (!newContact) return false;
      this.attacking = true;
      this.attackImage = 0;
      JELLY_STING_SOUND.currentTime = 0;
      playGameSound(JELLY_STING_SOUND);
      return true;
   }

   /** Shows the next attack frame and ends the attack after the last frame. */
   playAttackAnimation() {
      this.currentImage = this.attackImage;
      this.animateObject(this.JELLY_ATTACK_IMAGES);
      this.attackImage++;
      if (this.attackImage >= this.JELLY_ATTACK_IMAGES.length) this.attacking = false;
   }
}
