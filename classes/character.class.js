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
      'img/sharkie/idle/frame1.png',
      'img/sharkie/idle/frame2.png',
      'img/sharkie/idle/frame3.png',
      'img/sharkie/idle/frame4.png',
      'img/sharkie/idle/frame5.png',
      'img/sharkie/idle/frame6.png',
      'img/sharkie/idle/frame7.png',
      'img/sharkie/idle/frame8.png',
      'img/sharkie/idle/frame9.png',
      'img/sharkie/idle/frame10.png',
      'img/sharkie/idle/frame11.png',
      'img/sharkie/idle/frame12.png',
      'img/sharkie/idle/frame13.png',
      'img/sharkie/idle/frame14.png',
      'img/sharkie/idle/frame15.png',
      'img/sharkie/idle/frame16.png',
      'img/sharkie/idle/frame17.png',
      'img/sharkie/idle/frame18.png',
   ];

   CHARACTER_LONG_IDLE_IMAGES = [
      'img/sharkie/longIdle/i1.png',
      'img/sharkie/longIdle/i2.png',
      'img/sharkie/longIdle/i3.png',
      'img/sharkie/longIdle/i4.png',
      'img/sharkie/longIdle/i5.png',
      'img/sharkie/longIdle/i6.png',
      'img/sharkie/longIdle/i7.png',
      'img/sharkie/longIdle/i8.png',
      'img/sharkie/longIdle/i9.png',
      'img/sharkie/longIdle/i10.png',
      'img/sharkie/longIdle/i11.png',
      'img/sharkie/longIdle/i12.png',
      'img/sharkie/longIdle/i13.png',
      'img/sharkie/longIdle/i14.png',
   ];

   CHARACTER_SWIM_IMAGES = ['img/sharkie/swim/frame1.png', 'img/sharkie/swim/frame2.png', 'img/sharkie/swim/frame3.png', 'img/sharkie/swim/frame4.png', 'img/sharkie/swim/frame5.png', 'img/sharkie/swim/frame6.png'];

   CHARACTER_DEAD_IMAGES = [
      'img/sharkie/dead/poisoned/frame1.png',
      'img/sharkie/dead/poisoned/frame2.png',
      'img/sharkie/dead/poisoned/frame3.png',
      'img/sharkie/dead/poisoned/frame4.png',
      'img/sharkie/dead/poisoned/frame5.png',
      'img/sharkie/dead/poisoned/frame6.png',
      'img/sharkie/dead/poisoned/frame7.png',
      'img/sharkie/dead/poisoned/frame8.png',
      'img/sharkie/dead/poisoned/frame9.png',
      'img/sharkie/dead/poisoned/frame10.png',
      'img/sharkie/dead/poisoned/frame11.png',
      'img/sharkie/dead/poisoned/frame12.png',
   ];

   CHARACTER_HURT_IMAGES = ['img/sharkie/hurt/electricShock/frame1.png', 'img/sharkie/hurt/electricShock/frame2.png', 'img/sharkie/hurt/electricShock/frame3.png'];

   CHARACTER_BUBBLE_ATTACK_IMAGES = [
      'img/sharkie/attack/bubbleTrap/op1WithBubbleFormation/frame1.png',
      'img/sharkie/attack/bubbleTrap/op1WithBubbleFormation/frame2.png',
      'img/sharkie/attack/bubbleTrap/op1WithBubbleFormation/frame3.png',
      'img/sharkie/attack/bubbleTrap/op1WithBubbleFormation/frame4.png',
      'img/sharkie/attack/bubbleTrap/op1WithBubbleFormation/frame5.png',
      'img/sharkie/attack/bubbleTrap/op1WithBubbleFormation/frame6.png',
      'img/sharkie/attack/bubbleTrap/op1WithBubbleFormation/frame7.png',
      'img/sharkie/attack/bubbleTrap/op1WithBubbleFormation/frame8.png',
   ];

   CHARACTER_POISON_ATTACK_IMAGES = [
      'img/sharkie/attack/bubbleTrap/forWhale/frame1.png',
      'img/sharkie/attack/bubbleTrap/forWhale/frame2.png',
      'img/sharkie/attack/bubbleTrap/forWhale/frame3.png',
      'img/sharkie/attack/bubbleTrap/forWhale/frame4.png',
      'img/sharkie/attack/bubbleTrap/forWhale/frame5.png',
      'img/sharkie/attack/bubbleTrap/forWhale/frame6.png',
      'img/sharkie/attack/bubbleTrap/forWhale/frame7.png',
      'img/sharkie/attack/bubbleTrap/forWhale/frame8.png',
   ];

   CHARACTER_SLAP_ATTACK_IMAGES = ['img/sharkie/attack/finSlap/frame1.png', 'img/sharkie/attack/finSlap/frame2.png', 'img/sharkie/attack/finSlap/frame3.png', 'img/sharkie/attack/finSlap/frame4.png', 'img/sharkie/attack/finSlap/frame5.png', 'img/sharkie/attack/finSlap/frame6.png', 'img/sharkie/attack/finSlap/frame7.png', 'img/sharkie/attack/finSlap/frame8.png'];

   world;
   attackImage = 0;
   activeAttack;
   bubbleAttacking = false;
   poisonAttacking = false;
   slapAttacking = false;

   /** Loads Sharkie's images and starts the character timers. */
   constructor() {
      super().loadImage('img/sharkie/idle/frame1.png');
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

   /** Updates attack frames every 60 ms and the other animations every 120 ms. */
   startAnimationTimer() {
      let regularFrame = false;
      this.animationIntervalId = setInterval(() => {
         this.handleAnimation(regularFrame);
         regularFrame = !regularFrame;
      }, 60);
   }

   /**
    * Chooses Sharkie's animation based on the current state.
    * @param {boolean} regularFrame - Whether this tick also advances regular animations.
    */
   handleAnimation(regularFrame) {
      if (this.isDead()) {
         if (regularFrame) this.handleDeadAnimation();
      } else if (this.isHurt()) {
         if (regularFrame) this.playHurtAnimation(this.CHARACTER_HURT_IMAGES);
      } else if (this.bubbleAttacking || this.poisonAttacking || this.slapAttacking) {
         this.handleAttackAnimation();
      } else if (regularFrame && this.isSwimming()) {
         this.handleSwimAnimation();
      } else if (regularFrame) this.handleIdleAnimation();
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

   /** Advances the current attack before starting a pending one. */
   handleAttackAnimation() {
      if (this.attackImage === 0) this.activeAttack = this.getPendingAttack();
      this.resetIdleProperties();
      this.currentImage = this.attackImage;
      if (this.activeAttack === 'bubble') this.handleBubbleAttack();
      else if (this.activeAttack === 'poison') this.handlePoisonAttack();
      else this.handleSlapAttackAnimation();
   }

   /** @returns {string} The pending attack with the highest priority. */
   getPendingAttack() {
      if (this.bubbleAttacking) return 'bubble';
      if (this.poisonAttacking) return 'poison';
      return 'slap';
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

   /**
    * Starts the timer that moves Sharkie while alive.
    * The timer callback moves Sharkie while he is alive.
    */
   startMovementTimer() {
      this.movementIntervalId = setInterval(() => {
         if (!this.isDead()) {
            this.handleHorizontalMovement();
            this.handleVerticalMovement();
         }
      }, 1000 / 60);
   }

   /**
    * Counts how long Sharkie has been idle, up to five seconds.
    * The timer callback adds one second while Sharkie is idle, up to five seconds.
    */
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
         this.updateCameraPosition();
      }
      if (this.isMoveLeftAllowed()) {
         this.otherDirection = true;
         this.moveLeft();
         this.updateCameraPosition();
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
      let levelWidth = this.world.currentLevel.levelWidth * 1800;
      return this.world.keyboard.RIGHT && this.x + this.speed + this.width <= levelWidth;
   }

   /**
    * Checks the left key and the level's left boundary.
    * @returns {boolean} True when Sharkie can move left.
    */
   isMoveLeftAllowed() {
      return this.world.keyboard.LEFT && this.x - this.speed >= 0;
   }

   /**
    * Checks the up key and the upper movement boundary.
    * @returns {boolean} True when Sharkie can move up.
    */
   isMoveUpAllowed() {
      return this.world.keyboard.UP && this.y - this.speed >= -130;
   }

   /**
    * Checks the down key and the lower movement boundary.
    * @returns {boolean} True when Sharkie can move down.
    */
   isMoveDownAllowed() {
      return this.world.keyboard.DOWN && this.y + this.speed <= this.world.canvas.height - this.height + 60;
   }

   /** Keeps the camera within the level as Sharkie swims. */
   updateCameraPosition() {
      let levelWidth = this.world.currentLevel.levelWidth * 1800;
      let minCameraOffset = this.world.canvas.width - levelWidth;
      let cameraOffset = -this.x + 100;

      this.world.cameraOffsetX = Math.max(minCameraOffset, Math.min(0, cameraOffset));
   }

   /** Advances the sleep animation and plays a snore at the start of each loop. */
   playLongIdleAnimation() {
      let index = this.animateObject(this.CHARACTER_LONG_IDLE_IMAGES);
      if (index == 0) {
         SNORE_SOUND.currentTime = 0;
         playGameSound(SNORE_SOUND);
      }
   }

   /** Advances Sharkie's hurt animation and plays the damage sound. */
   playHurtAnimation() {
      this.resetIdleProperties();
      if (this.hurtImage === 0) this.currentImage = 0;
      playGameSound(CHARACTER_DAMAGE_SOUND);
      this.animateObject(this.CHARACTER_HURT_IMAGES);
      this.hurtImage++;
      if (this.hurtImage === this.CHARACTER_HURT_IMAGES.length) {
         this.lastHit = 0;
         this.hurtImage = 0;
      }
   }

   /** Advances the attack animation and releases a regular bubble at the end. */
   handleBubbleAttack() {
      this.animateObject(this.CHARACTER_BUBBLE_ATTACK_IMAGES);
      this.attackImage++;
      if (this.attackImage === this.CHARACTER_BUBBLE_ATTACK_IMAGES.length) {
         this.attackImage = 0;
         let bubble = new BubbleAttack(this.x, this.y, this.otherDirection);
         this.world.bubbleAttack.push(bubble);
         this.playAttackSound(BUBBLE_ATTACK_SOUND, 0.02);
         this.bubbleAttacking = false;
      }
   }

   /** Advances the attack animation, releases a poison bubble, and uses one dose of poison. */
   handlePoisonAttack() {
      this.animateObject(this.CHARACTER_POISON_ATTACK_IMAGES);
      this.attackImage++;
      if (this.attackImage === this.CHARACTER_POISON_ATTACK_IMAGES.length) {
         this.attackImage = 0;
         let bubble = new PoisonAttack(this.x, this.y, this.otherDirection);
         this.world.poisonAttack.push(bubble);
         POISON_ATTACK_SOUND.volume = 0.5;
         this.playAttackSound(POISON_ATTACK_SOUND, 0.1);
         this.poison -= 1;
         this.poisonAttacking = false;
      }
   }

   /**
    * Restarts an attack sound close to its audible onset.
    * @param {HTMLAudioElement} sound - The attack sound to play.
    * @param {number} startTime - Where to start the sound, in seconds.
    */
   playAttackSound(sound, startTime) {
      sound.currentTime = startTime;
      playGameSound(sound);
   }

   /** Advances the tail slap and triggers its sound and hit check on impact. */
   handleSlapAttackAnimation() {
      const index = this.animateObject(this.CHARACTER_SLAP_ATTACK_IMAGES);
      if (index === 4) {
         this.playAttackSound(SLAP_ATTACK_SOUND, 0.04);
         this.checkSlapHits();
      }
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
    * @param {MovableObject} enemy - The enemy to check.
    * @returns {boolean} True when the tail slap overlaps the enemy.
    */
   isSlapCollided(enemy) {
      const slapWidth = this.width - 270;
      const leftSlapShift = 30;
      const slapOffsetX = this.otherDirection ? this.width - 220 - slapWidth - leftSlapShift : 220;
      const slapLeft = this.x + slapOffsetX;
      const slapTop = this.y + 135;
      const enemyLeft = enemy.x + enemy.collisionOffsetX;
      const enemyTop = enemy.y + enemy.collisionOffsetY;
      return slapLeft + slapWidth > enemyLeft && slapLeft < enemyLeft + (enemy.width - enemy.collisionOffsetWidth) && slapTop + (this.height - 210) > enemyTop && slapTop < enemyTop + (enemy.height - enemy.collisionOffsetHeight);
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
