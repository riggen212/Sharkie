class EndBoss extends MovableObject {
   x = 4800;
   y = 0;
   height = 300;
   width = 300;
   healthBar = new EnemyHealthBar(140, 13, 45);
   speed = 2;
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
   attack = false;
   currentIndex;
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

   /**
    * Starts the boss animation timer.
    * The timer callback updates the boss animation.
    */
   animate() {
      this.animationIntervalId = setInterval(() => this.handleAnimation(), 160);
   }

   /** Chooses the boss animation for the current state. */
   handleAnimation() {
      if (!this.displayed && !this.introPassed) {
         this.playIntro();
      } else if (this.isDead()) {
         this.handleDeadAnimation();
      } else if (this.isHurt()) {
         this.playHurtAnimation(this.END_BOSS_HURT_IMAGES);
      } else if (this.attack) {
         this.playAttackAnimation();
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

   /**
    * Starts following Sharkie after the boss intro.
    * The timer callback moves the boss toward Sharkie if Sharkie is outside attack range.
    */
   startHuntCharacterTimer() {
      this.movementIntervalId = setInterval(() => {
         if (this.world.character.isColliding(this, this.range)) return;
         let characterCentre = this.world.character.x + this.world.character.width / 2;
         let endbossCentre = this.x + this.width / 2;
         if (endbossCentre - characterCentre >= this.speed) {
            this.moveLeft();
            this.otherDirection = false;
         } else if (characterCentre - endbossCentre >= this.speed) {
            this.moveRight();
            this.otherDirection = true;
         }
      }, 1000 / 60);
   }

   /** Advances the boss death animation, marks the game as won, and stops gameplay timers. */
   handleDeadAnimation() {
      this.playDeadAnimation(this.END_BOSS_DEAD_IMAGES, this.stopY);
      win = true;
      stopAllIntervals(win, lose);
   }

   /** Advances the boss attack, plays its sound, and damages Sharkie if the hit frame connects. */
   playAttackAnimation() {
      this.currentIndex = this.animateObject(this.END_BOSS_ATTACK_IMAGES);
      if (this.currentIndex === 0 && this.attack) {
         BOSS_ATTACK_SOUND.currentTime = 0;
         playGameSound(BOSS_ATTACK_SOUND);
      }
      if (this.currentIndex === 3 && this.world.character.isColliding(this, 20)) this.world.character.hit(this.damage);
      this.attack = false;
   }

   /** Advances the boss swimming animation. */
   playSwimAnimation() {
      this.animateObject(this.END_BOSS_SWIM_IMAGES);
   }
}
