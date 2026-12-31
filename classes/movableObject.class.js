class MovableObject extends DrawableObject {
   speed = 0.5;
   otherDirection = false;

   speedY = 0;
   stopY;
   acceleration = 0.04;

   hp = 100;
   lastHit = 0;
   movementIntervalId;
   animationIntervalId;
   gravityIntervalId;
   deathAscentIntervalId;
   deathResultTimeoutId;

   hurtImage = 0;
   deadImage = 0;
   idleTime = 0;
   isIdle = false;

   /** Starts the timer that moves the object to the left. */
   startLeftMovementTimer() {
      this.movementIntervalId = setInterval(() => this.moveLeft(), 1000 / 60);
   }

   /** Moves the object left by its current speed. */
   moveLeft() {
      this.x -= this.speed;
   }

   /** Moves the object right by its current speed. */
   moveRight() {
      this.x += this.speed;
   }

   /** Moves the object up by its current speed. */
   moveUp() {
      this.y -= this.speed;
   }

   /** Moves the object down by its current speed. */
   moveDown() {
      this.y += this.speed;
   }

   /**
    * Checks whether this object's collision area overlaps another object's collision area.
    * @param {DrawableObject} e - The object whose collision area is checked.
    * @param {number} range - Extra horizontal reach on either side, in pixels.
    * @returns {boolean} True when the collision areas overlap within the given reach.
    */
   isColliding(e, range) {
      return (
         this.x + this.collisionOffsetX + (this.width - this.collisionOffsetWidth) > e.x + e.collisionOffsetX - range &&
         this.y + this.collisionOffsetY + (this.height - this.collisionOffsetHeight) > e.y + e.collisionOffsetY &&
         this.x + this.collisionOffsetX < e.x + e.collisionOffsetX + (e.width - e.collisionOffsetWidth) + range &&
         this.y + this.collisionOffsetY < e.y + e.collisionOffsetY + (e.height - e.collisionOffsetHeight)
      );
   }

   /**
    * Subtracts damage, keeps health at or above zero, and records the hit time when health does
    * not go below zero.
    * @param {number} damage - The number of health points to subtract.
    */
   hit(damage) {
      this.hurt = true;
      this.hp -= damage;
      if (this.hp < 0) {
         this.hp = 0;
      } else {
         this.lastHit = new Date().getTime();
      }
   }

   /**
    * Checks whether less than five seconds have passed since the last recorded hit.
    * @returns {boolean} True while the object is considered hurt.
    */
   isHurt() {
      let timePassed = new Date().getTime() - this.lastHit;
      timePassed = timePassed / 1000;
      return timePassed < 5;
   }

   /**
    * Checks whether the object has run out of health.
    * @returns {boolean} True when health is zero.
    */
   isDead() {
      return this.hp == 0;
   }

   /**
    * Starts a timer that makes the object sink while the up input is released.
    * The timer callback applies one gravity step while the character is alive.
    * @param {World} world - The game world that provides the movement inputs.
    */
   applyGravity(world) {
      this.gravityIntervalId = setInterval(() => {
         if (this.isDead()) {
            this.stopAnimation(this.gravityIntervalId);
         } else if (this.y < 200 && !world.keyboard.UP) {
            this.y -= this.speedY;
            this.speedY -= this.acceleration;
         } else this.speedY = 0;
      }, 1000 / 25);
   }

   /**
    * Shows the next cached image and advances the animation counter.
    * @param {string[]} images - Paths to the frames in display order.
    * @returns {number} The zero-based index of the frame shown.
    */
   animateObject(images) {
      let index = this.currentImage % images.length;
      let path = images[index];
      this.img = this.imageCache[path];
      this.currentImage++;
      return index;
   }

   /**
    * Starts a timer that loops through the supplied animation frames.
    * The timer callback shows the next frame of the animation.
    * @param {string[]} images - Paths to the frames in display order.
    */
   animate(images) {
      this.currentImage = 0;
      this.animationIntervalId = setInterval(() => this.animateObject(images), 160);
   }

   /** Clears the idle flag and resets the idle timer count. */
   resetIdleProperties() {
      this.idleTime = 0;
      this.isIdle = false;
   }

   /**
    * Advances the hurt animation and resets the hurt state when it finishes.
    * @param {string[]} imageArray - Paths to the hurt frames in display order.
    */
   playHurtAnimation(imageArray) {
      this.resetIdleProperties();
      if (this.hurtImage === 0) this.currentImage = 0;
      if (this.currentImage === 0 && this instanceof Puffer) {
         PUFFER_INFLATE_SOUND.currentTime = 0;
         playGameSound(PUFFER_INFLATE_SOUND);
      }
      this.animateObject(imageArray);
      this.hurtImage++;
      if (this.hurtImage === imageArray.length) {
         this.lastHit = 0;
         this.hurtImage = 0;
      }
   }

   /**
    * Advances the death animation and checks whether it has finished.
    * @param {string[]} imageArray - Paths to the death frames in display order.
    * @param {(number|undefined)} stopY - The vertical position at which the ascent stops, if set.
    */
   playDeadAnimation(imageArray, stopY) {
      this.resetIdleProperties();
      this.startDeadAnimation();
      this.animateObject(imageArray);
      this.deadImage++;
      this.finishDeathAnimation(imageArray, stopY);
   }

   /** Resets the frame counter and plays the death sound on the first frame. */
   startDeadAnimation() {
      if (this.deadImage === 0) {
         this.currentImage = 0;
         this.playDeathSound();
      }
   }

   /**
    * Ends Sharkie's death animation or starts an enemy's ascent after the last frame.
    * @param {string[]} imageArray - Paths to the death frames in display order.
    * @param {(number|undefined)} stopY - The vertical position at which the ascent stops, if set.
    */
   finishDeathAnimation(imageArray, stopY) {
      if (this.deadImage === imageArray.length) {
         this.lastHit = 0;
         this.deadImage = 0;
         this.stopAnimation(this.animationIntervalId);
         if (this instanceof Character) {
            this.deathResultTimeoutId = setTimeout(showEndScreen, 120);
         } else this.handleDeathAscent(stopY);
      }
   }

   /** Plays the death sound at the start of the animation. */
   playDeathSound() {
      if (this.currentImage === 0) {
         ENEMY_MOVES_UP_SOUND.currentTime = 0;
         playGameSound(ENEMY_MOVES_UP_SOUND);
      }
   }

   /**
    * Moves a defeated enemy upward and shows the victory screen when the boss finishes.
    * The timer callback moves the defeated object up or finishes its ascent.
    * @param {(number|undefined)} stopY - The vertical position at which the ascent stops, if set.
    */
   handleDeathAscent(stopY) {
      this.speedY = 0;
      this.deathAscentIntervalId = setInterval(() => {
         if (this.y > stopY) {
            this.moveUp();
         } else {
            this.stopAnimation(this.deathAscentIntervalId);
            if (this instanceof EndBoss && win) showEndScreen();
         }
      }, 20);
   }
}
