class Character extends MovableObject {
   x = 100;
   y = 0;
   stopY = -80;
   height = 300;
   width = 300;
   speed = 4;
   poison = 0;
   coins = 0;

   collisionOffsetX = 65;
   collisionOffsetY = 145;
   collisionOffsetWidth = 130;
   collisionOffsetHeight = 210;

   CHARACTER_IDLE_IMAGES = [
      'img/1_sharkie/1_idle/1.png',
      'img/1_sharkie/1_idle/2.png',
      'img/1_sharkie/1_idle/3.png',
      'img/1_sharkie/1_idle/4.png',
      'img/1_sharkie/1_idle/5.png',
      'img/1_sharkie/1_idle/6.png',
      'img/1_sharkie/1_idle/7.png',
      'img/1_sharkie/1_idle/8.png',
      'img/1_sharkie/1_idle/9.png',
      'img/1_sharkie/1_idle/10.png',
      'img/1_sharkie/1_idle/11.png',
      'img/1_sharkie/1_idle/12.png',
      'img/1_sharkie/1_idle/13.png',
      'img/1_sharkie/1_idle/14.png',
      'img/1_sharkie/1_idle/15.png',
      'img/1_sharkie/1_idle/16.png',
      'img/1_sharkie/1_idle/17.png',
      'img/1_sharkie/1_idle/18.png',
   ];

   CHARACTER_LONG_IDLE_IMAGES = [
      'img/1_sharkie/2_long_idle/i1.png',
      'img/1_sharkie/2_long_idle/i2.png',
      'img/1_sharkie/2_long_idle/i3.png',
      'img/1_sharkie/2_long_idle/i4.png',
      'img/1_sharkie/2_long_idle/i5.png',
      'img/1_sharkie/2_long_idle/i6.png',
      'img/1_sharkie/2_long_idle/i7.png',
      'img/1_sharkie/2_long_idle/i8.png',
      'img/1_sharkie/2_long_idle/i9.png',
      'img/1_sharkie/2_long_idle/i10.png',
      'img/1_sharkie/2_long_idle/i11.png',
      'img/1_sharkie/2_long_idle/i12.png',
      'img/1_sharkie/2_long_idle/i13.png',
      'img/1_sharkie/2_long_idle/i14.png',
   ];

   CHARACTER_SWIM_IMAGES = ['img/1_sharkie/3_swim/1.png', 'img/1_sharkie/3_swim/2.png', 'img/1_sharkie/3_swim/3.png', 'img/1_sharkie/3_swim/4.png', 'img/1_sharkie/3_swim/5.png', 'img/1_sharkie/3_swim/6.png'];

   CHARACTER_DEAD_IMAGES = [
      'img/1_sharkie/6.dead/1_poisoned/1.png',
      'img/1_sharkie/6.dead/1_poisoned/2.png',
      'img/1_sharkie/6.dead/1_poisoned/3.png',
      'img/1_sharkie/6.dead/1_poisoned/4.png',
      'img/1_sharkie/6.dead/1_poisoned/5.png',
      'img/1_sharkie/6.dead/1_poisoned/6.png',
      'img/1_sharkie/6.dead/1_poisoned/7.png',
      'img/1_sharkie/6.dead/1_poisoned/8.png',
      'img/1_sharkie/6.dead/1_poisoned/9.png',
      'img/1_sharkie/6.dead/1_poisoned/10.png',
      'img/1_sharkie/6.dead/1_poisoned/11.png',
      'img/1_sharkie/6.dead/1_poisoned/12.png',
   ];

   CHARACTER_HURT_IMAGES = ['img/1_sharkie/5_hurt/2_electric_shock/1.png', 'img/1_sharkie/5_hurt/2_electric_shock/2.png', 'img/1_sharkie/5_hurt/2_electric_shock/3.png'];

   CHARACTER_BUBBLE_ATTACK_IMAGES = [
      'img/1_sharkie/4_attack/bubble_trap/op1_(with_bubble_formation)/1.png',
      'img/1_sharkie/4_attack/bubble_trap/op1_(with_bubble_formation)/2.png',
      'img/1_sharkie/4_attack/bubble_trap/op1_(with_bubble_formation)/3.png',
      'img/1_sharkie/4_attack/bubble_trap/op1_(with_bubble_formation)/4.png',
      'img/1_sharkie/4_attack/bubble_trap/op1_(with_bubble_formation)/5.png',
      'img/1_sharkie/4_attack/bubble_trap/op1_(with_bubble_formation)/6.png',
      'img/1_sharkie/4_attack/bubble_trap/op1_(with_bubble_formation)/7.png',
      'img/1_sharkie/4_attack/bubble_trap/op1_(with_bubble_formation)/8.png',
   ];

   CHARACTER_POISON_ATTACK_IMAGES = [
      'img/1_sharkie/4_attack/bubble_trap/for_whale/1.png',
      'img/1_sharkie/4_attack/bubble_trap/for_whale/2.png',
      'img/1_sharkie/4_attack/bubble_trap/for_whale/3.png',
      'img/1_sharkie/4_attack/bubble_trap/for_whale/4.png',
      'img/1_sharkie/4_attack/bubble_trap/for_whale/5.png',
      'img/1_sharkie/4_attack/bubble_trap/for_whale/6.png',
      'img/1_sharkie/4_attack/bubble_trap/for_whale/7.png',
      'img/1_sharkie/4_attack/bubble_trap/for_whale/8.png',
   ];

   CHARACTER_SLAP_ATTACK_IMAGES = ['img/1_sharkie/4_attack/fin_slap/1.png', 'img/1_sharkie/4_attack/fin_slap/2.png', 'img/1_sharkie/4_attack/fin_slap/3.png', 'img/1_sharkie/4_attack/fin_slap/4.png', 'img/1_sharkie/4_attack/fin_slap/5.png', 'img/1_sharkie/4_attack/fin_slap/6.png', 'img/1_sharkie/4_attack/fin_slap/7.png', 'img/1_sharkie/4_attack/fin_slap/8.png'];

   world;
   attackImage = 0;
   bubbleAttacking = false;
   poisonAttacking = false;
   slapAttacking = false;

   /** Loads Sharkie's images and starts the character timers. */
   constructor() {
      super().loadImage('img/1_sharkie/1_idle/1.png');
      this.loadImages(this.CHARACTER_IDLE_IMAGES);
      this.loadImages(this.CHARACTER_SWIM_IMAGES);
      this.loadImages(this.CHARACTER_DEAD_IMAGES);
      this.loadImages(this.CHARACTER_HURT_IMAGES);
      this.loadImages(this.CHARACTER_BUBBLE_ATTACK_IMAGES);
      this.loadImages(this.CHARACTER_POISON_ATTACK_IMAGES);
      this.loadImages(this.CHARACTER_LONG_IDLE_IMAGES);
      this.loadImages(this.CHARACTER_SLAP_ATTACK_IMAGES);
      this.animate();
   }

   /** Starts Sharkie's movement, animation, and idle timers. */
   animate() {
      this.startMovementTimer();
      this.startAnimationTimer();
      this.startIdleTimer();
   }

   /** Starts the timer that updates Sharkie's animation. */
   startAnimationTimer() {
      this.animationIntervalId = setInterval(() => {
         this.handleAnimation();
      }, 120);
   }

   /** Chooses Sharkie's animation based on the current state. */
   handleAnimation() {
      if (this.isDead()) {
         this.handleDeadAnimation();
      } else if (this.isHurt()) {
         this.playHurtAnimation(this.CHARACTER_HURT_IMAGES);
      } else if (this.bubbleAttacking || this.poisonAttacking || this.slapAttacking) {
         this.handleAttackAnimation(this.bubbleAttacking, this.poisonAttacking, this.slapAttacking);
      } else if (this.isSwimming()) {
         this.handleSwimAnimation();
      } else this.handleIdleAnimation();
   }

   /** Advances Sharkie's death animation, marks the game as lost, and stops gameplay timers. */
   handleDeadAnimation() {
      this.playDeadAnimation(this.CHARACTER_DEAD_IMAGES, this.stopY);
      lose = true;
      stopAllIntervals(win, lose);
   }

   /** Resets idle tracking and advances the swimming animation. */
   handleSwimAnimation() {
      this.resetIdleProperties();
      this.animateObject(this.CHARACTER_SWIM_IMAGES);
   }

   /**
    * Advances the active attack and checks for hits at the slap's impact frame.
    * @param {boolean} bubbleAttack - Whether a regular bubble attack is active.
    * @param {boolean} poisonAttack - Whether a poison bubble attack is active.
    * @param {boolean} slapAttack - Whether a tail slap is active.
    */
   handleAttackAnimation(bubbleAttack, poisonAttack, slapAttack) {
      if (bubbleAttack) {
         this.handleBubbleAttack();
      } else if (poisonAttack) {
         this.handlePoisonAttack();
      } else if (slapAttack) {
         this.handleSlapAttackAnimation();
         if (this.currentIndex == 4) this.checkSlapHits();
      }
   }

   /** Chooses between the short idle animation and the sleep animation. */
   handleIdleAnimation() {
      if (this.idleTime == 5) {
         this.playLongIdleAnimation();
      } else {
         this.playLowIdleAnimation();
      }
   }

   /** Advances the short idle animation and marks Sharkie as idle. */
   playLowIdleAnimation() {
      this.animateObject(this.CHARACTER_IDLE_IMAGES);
      this.isIdle = true;
   }

   /** Starts the timer that moves Sharkie while alive. */
   startMovementTimer() {
      this.movementIntervalId = setInterval(() => {
         if (!this.isDead()) {
            this.handleHorizontalMovement();
            this.handleVerticalMovement();
         }
      }, 1000 / 60);
   }

   /** Counts how long Sharkie has been idle, up to five seconds. */
   startIdleTimer() {
      this.idleIntervalId = setInterval(() => {
         if (this.isIdle && this.idleTime < 5) this.idleTime++;
      }, 1000);
   }

   /** Moves Sharkie horizontally and adjusts the facing direction and camera. */
   handleHorizontalMovement() {
      if (this.isMoveRightAllowed()) {
         this.otherDirection = false;
         this.moveRight();
         this.world.cameraOffsetX = -this.x + 100;
      }
      if (this.isMoveLeftAllowed()) {
         this.otherDirection = true;
         this.moveLeft();
         this.world.cameraOffsetX = -this.x + 100;
      }
   }

   /** Moves Sharkie up or down when the corresponding move is allowed. */
   handleVerticalMovement() {
      if (this.isMoveUpAllowed()) this.moveUp();
      if (this.isMoveDownAllowed()) this.moveDown();
   }

   /**
    * Checks the right key and the level's right boundary.
    * @returns {boolean} True when Sharkie can move right.
    */
   isMoveRightAllowed() {
      return this.world.keyboard.RIGHT && this.x + this.speed <= this.world.currentLevel.levelWidth * 1800 - (this.world.canvas.width - 100);
   }
   /**
    * Checks the left key and the level's left boundary.
    * @returns {boolean} True when Sharkie can move left.
    */
   isMoveLeftAllowed() {
      return this.world.keyboard.LEFT && this.x - this.speed >= 100;
   }

   /**
    * Checks the up key and the upper movement boundary.
    * @returns {boolean} True when Sharkie can move up.
    */
   isMoveUpAllowed() {
      return this.world.keyboard.UP && this.y + this.speed >= 0 - 130;
   }

   /**
    * Checks the down key and the lower movement boundary.
    * @returns {boolean} True when Sharkie can move down.
    */
   isMoveDownAllowed() {
      return this.world.keyboard.DOWN && this.y + this.speed <= this.world.canvas.height - this.height + 60;
   }

   /** Advances the sleep animation and plays a snore at the start of each loop. */
   playLongIdleAnimation() {
      let index = this.animateObject(this.CHARACTER_LONG_IDLE_IMAGES);
      if (index == 0) {
         SNORE_SOUND.currentTime = 0;
         SNORE_SOUND.play();
      }
   }

   /** Clears Sharkie's idle flag and resets the idle timer count. */
   resetIdleProperties() {
      this.idleTime = 0;
      this.isIdle = false;
   }

   /** Advances Sharkie's hurt animation and plays the damage sound. */
   playHurtAnimation() {
      this.resetIdleProperties();
      if (this.hurtImage === 0) this.currentImage = 0;
      CHARACTER_DAMAGE_SOUND.play();
      this.animateObject(this.CHARACTER_HURT_IMAGES);
      this.hurtImage++;
      if (this.hurtImage === this.CHARACTER_HURT_IMAGES.length) {
         this.lastHit = 0;
         this.hurtImage = 0;
      }
   }

   /** Advances the attack animation and releases a regular bubble at the end. */
   handleBubbleAttack() {
      this.resetIdleProperties();
      if (this.attackImage === 0) this.currentImage = 0;
      this.animateObject(this.CHARACTER_BUBBLE_ATTACK_IMAGES);
      this.attackImage++;
      if (this.attackImage === this.CHARACTER_BUBBLE_ATTACK_IMAGES.length) {
         this.attackImage = 0;
         let bubble = new BubbleAttack(this.x, this.y);
         this.world.bubbleAttack.push(bubble);
         BUBBLE_ATTACK_SOUND.play();
         this.bubbleAttacking = false;
      }
   }

   /** Advances the attack animation, releases a poison bubble, and uses one dose of poison. */
   handlePoisonAttack() {
      this.resetIdleProperties();
      if (this.attackImage === 0) this.currentImage = 0;
      this.animateObject(this.CHARACTER_POISON_ATTACK_IMAGES);
      this.attackImage++;
      if (this.attackImage === this.CHARACTER_POISON_ATTACK_IMAGES.length) {
         this.attackImage = 0;
         let bubble = new PoisonAttack(this.x, this.y);
         this.world.poisonAttack.push(bubble);
         POISON_ATTACK_SOUND.play();
         this.poison -= 1;
         this.poisonAttacking = false;
      }
   }

   /** Advances the tail slap animation and plays the slap sound on the third frame. */
   handleSlapAttackAnimation() {
      this.resetIdleProperties();
      if (this.attackImage === 0) this.currentImage = 0;
      if (this.attackImage === 2) SLAP_ATTACK_SOUND.play();
      this.currentIndex = this.animateObject(this.CHARACTER_SLAP_ATTACK_IMAGES);
      this.attackImage++;
      if (this.attackImage === this.CHARACTER_SLAP_ATTACK_IMAGES.length) {
         this.attackImage = 0;
         this.slapAttacking = false;
      }
   }

   /** Damages living enemies within reach of Sharkie's tail slap. */
   checkSlapHits() {
      for (const puffer of this.world.currentLevel.pufferFish) {
         if (this.isSlapCollided(puffer) && !puffer.isDead()) puffer.hit(this.world.currentLevel.slapDamage);
      }
      for (const jelly of this.world.currentLevel.jellyfish) {
         if (this.isSlapCollided(jelly) && !jelly.isDead()) jelly.hit(this.world.currentLevel.slapDamage);
      }
      for (const endBoss of this.world.currentLevel.endBoss) {
         if (this.isSlapCollided(endBoss) && !endBoss.isDead()) endBoss.hit(this.world.currentLevel.slapDamage);
      }
   }

   /**
    * Checks whether Sharkie's tail slap overlaps an enemy's collision area.
    * @param {MovableObject} e - The enemy to check.
    * @returns {boolean} True when the tail slap overlaps the enemy.
    */
   isSlapCollided(e) {
      return this.x + 220 + (this.width - 270) > e.x + e.collisionOffsetX && this.y + 135 + (this.height - 210) > e.y + e.collisionOffsetY && this.x + 220 < e.x + e.collisionOffsetX + (e.width - e.collisionOffsetWidth) && this.y + 135 < e.y + e.collisionOffsetY + (e.height - e.collisionOffsetHeight);
   }

   /**
    * Marks the attack selected by the key press as active.
    * @param {KeyboardEvent} e - The key press that selects an attack.
    */
   startAttack(e) {
      if (e.code === 'Space') this.bubbleAttacking = true;
      if (e.code === 'KeyD') this.poisonAttacking = true;
      if (e.code === 'KeyS') this.slapAttacking = true;
   }

   /**
    * Checks whether any movement input is held down.
    * @returns {boolean} True when at least one movement input is active.
    */
   isSwimming() {
      return this.world.keyboard.RIGHT || this.world.keyboard.LEFT || this.world.keyboard.UP || this.world.keyboard.DOWN;
   }
}
