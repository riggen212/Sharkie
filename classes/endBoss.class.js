class EndBoss extends MovableObject {
   x = 4800;
   y = 0;
   height = 300;
   width = 300;
   healthBar = new EnemyHealthBar(140, 13, 45);
   speed = 2;
   verticalSpeed = 1.5;
   dashSpeed = 8;
   range = 50;
   maxHp = 500;
   hp = this.maxHp;
   world;
   damage;

   collisionOffsetX = 18;
   collisionOffsetY = 140;
   collisionOffsetWidth = 40;
   collisionOffsetHeight = 190;
   displayed = false;
   introPassed = false;
   attacking = false;
   attackFrame = 0;
   recoveryDuration = 550;
   recoveryUntil = 0;
   introIntervalId;

   END_BOSS_INTRO_IMAGES = [
      'img/enemy/finalEnemy/introduce/frame1.png',
      'img/enemy/finalEnemy/introduce/frame2.png',
      'img/enemy/finalEnemy/introduce/frame3.png',
      'img/enemy/finalEnemy/introduce/frame4.png',
      'img/enemy/finalEnemy/introduce/frame5.png',
      'img/enemy/finalEnemy/introduce/frame6.png',
      'img/enemy/finalEnemy/introduce/frame7.png',
      'img/enemy/finalEnemy/introduce/frame8.png',
      'img/enemy/finalEnemy/introduce/frame9.png',
      'img/enemy/finalEnemy/introduce/frame10.png',
   ];

   END_BOSS_SWIM_IMAGES = [
      'img/enemy/finalEnemy/floating/frame1.png',
      'img/enemy/finalEnemy/floating/frame2.png',
      'img/enemy/finalEnemy/floating/frame3.png',
      'img/enemy/finalEnemy/floating/frame4.png',
      'img/enemy/finalEnemy/floating/frame5.png',
      'img/enemy/finalEnemy/floating/frame6.png',
      'img/enemy/finalEnemy/floating/frame7.png',
      'img/enemy/finalEnemy/floating/frame8.png',
      'img/enemy/finalEnemy/floating/frame9.png',
      'img/enemy/finalEnemy/floating/frame10.png',
      'img/enemy/finalEnemy/floating/frame11.png',
      'img/enemy/finalEnemy/floating/frame12.png',
      'img/enemy/finalEnemy/floating/frame13.png',
   ];

   END_BOSS_HURT_IMAGES = ['img/enemy/finalEnemy/hurt/frame1.png', 'img/enemy/finalEnemy/hurt/frame2.png', 'img/enemy/finalEnemy/hurt/frame3.png', 'img/enemy/finalEnemy/hurt/frame4.png'];

   END_BOSS_DEAD_IMAGES = ['img/enemy/finalEnemy/dead/dead1.png', 'img/enemy/finalEnemy/dead/dead2.png', 'img/enemy/finalEnemy/dead/dead3.png', 'img/enemy/finalEnemy/dead/dead4.png', 'img/enemy/finalEnemy/dead/dead5.png'];

   END_BOSS_ATTACK_IMAGES = ['img/enemy/finalEnemy/attack/frame1.png', 'img/enemy/finalEnemy/attack/frame2.png', 'img/enemy/finalEnemy/attack/frame3.png', 'img/enemy/finalEnemy/attack/frame4.png', 'img/enemy/finalEnemy/attack/frame5.png', 'img/enemy/finalEnemy/attack/frame6.png'];

   /**
    * Loads the boss animations and starts the boss animation timer.
    * @param {number} damage - The damage dealt by a successful boss attack.
    */
   constructor(damage) {
      super().loadImage('img/enemy/finalEnemy/introduce/frame1.png');
      this.damage = damage;
      this.loadImages(this.END_BOSS_INTRO_IMAGES);
      this.loadImages(this.END_BOSS_SWIM_IMAGES);
      this.loadImages(this.END_BOSS_ATTACK_IMAGES);
      this.loadImages(this.END_BOSS_HURT_IMAGES);
      this.loadImages(this.END_BOSS_DEAD_IMAGES);
      this.animate();
   }

   /** Updates attack frames every 80 ms and the other animations every 160 ms. */
   animate() {
      let regularFrame = false;
      this.animationIntervalId = setInterval(() => {
         if (regularFrame || this.attacking) this.handleAnimation();
         regularFrame = !regularFrame;
      }, 80);
   }

   /** Chooses the boss animation for the current state. */
   handleAnimation() {
      if (!this.displayed && !this.introPassed) {
         this.playIntro();
      } else if (this.isDead()) {
         this.attacking = false;
         this.handleDeadAnimation();
      } else if (this.attacking) {
         this.playAttackAnimation();
      } else if (this.isHurt()) {
         this.playHurtAnimation(this.END_BOSS_HURT_IMAGES);
      } else if (this.introPassed) {
         this.playSwimAnimation();
      }
   }

   /**
    * Plays the boss entrance once and marks the introduction as complete.
    * The timer callback shows the next intro frame and starts the chase after the last frame.
    */
   playIntro() {
      this.displayed = true;
      let counter = 0;
      this.introIntervalId = setInterval(() => {
         this.animateObject(this.END_BOSS_INTRO_IMAGES);
         counter++;
         if (counter === this.END_BOSS_INTRO_IMAGES.length) {
            this.introPassed = true;
            this.stopAnimation(this.introIntervalId);
            this.startHuntCharacterTimer();
         }
      }, 160);
   }

   /** Starts the timer for tracking Sharkie and moving during attacks. */
   startHuntCharacterTimer() {
      this.movementIntervalId = setInterval(() => this.handleHunt(), 1000 / 60);
   }

   /** Chooses between pursuit, an attack, and the pause after a strike. */
   handleHunt() {
      if (this.isDead() || performance.now() < this.recoveryUntil) return;
      if (this.attacking) {
         this.moveDuringAttack();
         return;
      }
      if (this.world.character.isColliding(this, this.range) && !this.isHurt()) {
         this.startAttack();
      } else {
         this.followCharacter();
      }
   }

   /** Tracks Sharkie along both axes while staying within the swimming area. */
   followCharacter() {
      const character = this.world.character;
      const distanceX = character.x + character.width / 2 - (this.x + this.width / 2);
      const characterBounds = character.getCollisionBounds();
      const bossBounds = this.getCollisionBounds();
      const distanceY = characterBounds.y + characterBounds.height / 2 - (bossBounds.y + bossBounds.height / 2);
      const verticalStep = Math.max(-this.verticalSpeed, Math.min(this.verticalSpeed, distanceY));
      if (Math.abs(distanceX) >= this.speed) this.otherDirection = distanceX > 0;
      if (!character.isColliding(this, this.range)) this.x += Math.max(-this.speed, Math.min(this.speed, distanceX));
      const maxY = this.world.canvas.height - this.height + 20;
      this.y = Math.max(-80, Math.min(maxY, this.y + verticalStep));
   }

   /** Starts the attack from frame one and locks the direction of the lunge. */
   startAttack() {
      const character = this.world.character;
      this.otherDirection = character.x + character.width / 2 > this.x + this.width / 2;
      this.attackFrame = 0;
      this.attacking = true;
   }

   /** Moves the boss forward as it lunges through the third and fourth frames. */
   moveDuringAttack() {
      if (this.attackFrame < 3 || this.attackFrame > 4) return;
      const levelWidth = this.world.currentLevel.levelWidth * 1800;
      const distance = this.otherDirection ? this.dashSpeed : -this.dashSpeed;
      this.x = Math.max(0, Math.min(levelWidth - this.width, this.x + distance));
   }

   /** Advances the boss death animation, marks the game as won, and stops gameplay timers. */
   handleDeadAnimation() {
      this.playDeadAnimation(this.END_BOSS_DEAD_IMAGES, this.stopY);
      win = true;
      stopAllIntervals(win, lose);
   }

   /** Advances the attack and starts a recovery window after the final frame. */
   playAttackAnimation() {
      this.currentImage = this.attackFrame;
      const index = this.animateObject(this.END_BOSS_ATTACK_IMAGES);
      this.attackFrame++;
      if (index === 3) this.handleAttackImpact();
      if (this.attackFrame === this.END_BOSS_ATTACK_IMAGES.length) {
         this.attacking = false;
         this.recoveryUntil = performance.now() + this.recoveryDuration;
      }
   }

   /** Plays the attack sound and checks whether Sharkie is in front of the boss on impact. */
   handleAttackImpact() {
      const character = this.world.character;
      const bounds = character.getCollisionBounds();
      const bossCentre = this.x + this.width / 2;
      const inFront = this.otherDirection ? bounds.x + bounds.width > bossCentre : bounds.x < bossCentre;
      BOSS_ATTACK_SOUND.currentTime = 0.4;
      playGameSound(BOSS_ATTACK_SOUND);
      if (inFront && character.isColliding(this, 20)) character.hit(this.damage);
   }

   /** Advances the boss swimming animation. */
   playSwimAnimation() {
      this.animateObject(this.END_BOSS_SWIM_IMAGES);
   }
}
