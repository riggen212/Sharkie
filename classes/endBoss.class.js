class EndBoss extends MovableObject {
   x = 4800;
   y = 0;
   height = 300;
   width = 300;
   speed = 4;
   range = 50;
   hp = 500;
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

   END_BOSS_INTRO_IMAGES = [
      'img/2_enemy/3_final_enemy/1.Introduce/1.png',
      'img/2_enemy/3_final_enemy/1.Introduce/2.png',
      'img/2_enemy/3_final_enemy/1.Introduce/3.png',
      'img/2_enemy/3_final_enemy/1.Introduce/4.png',
      'img/2_enemy/3_final_enemy/1.Introduce/5.png',
      'img/2_enemy/3_final_enemy/1.Introduce/6.png',
      'img/2_enemy/3_final_enemy/1.Introduce/7.png',
      'img/2_enemy/3_final_enemy/1.Introduce/8.png',
      'img/2_enemy/3_final_enemy/1.Introduce/9.png',
      'img/2_enemy/3_final_enemy/1.Introduce/10.png',
   ];

   END_BOSS_SWIM_IMAGES = [
      'img/2_enemy/3_final_enemy/2.floating/1.png',
      'img/2_enemy/3_final_enemy/2.floating/2.png',
      'img/2_enemy/3_final_enemy/2.floating/3.png',
      'img/2_enemy/3_final_enemy/2.floating/4.png',
      'img/2_enemy/3_final_enemy/2.floating/5.png',
      'img/2_enemy/3_final_enemy/2.floating/6.png',
      'img/2_enemy/3_final_enemy/2.floating/7.png',
      'img/2_enemy/3_final_enemy/2.floating/8.png',
      'img/2_enemy/3_final_enemy/2.floating/9.png',
      'img/2_enemy/3_final_enemy/2.floating/10.png',
      'img/2_enemy/3_final_enemy/2.floating/11.png',
      'img/2_enemy/3_final_enemy/2.floating/12.png',
      'img/2_enemy/3_final_enemy/2.floating/13.png',
   ];

   END_BOSS_HURT_IMAGES = ['img/2_enemy/3_final_enemy/Hurt/1.png', 'img/2_enemy/3_final_enemy/Hurt/2.png', 'img/2_enemy/3_final_enemy/Hurt/3.png', 'img/2_enemy/3_final_enemy/Hurt/4.png'];

   END_BOSS_DEAD_IMAGES = ['img/2_enemy/3_final_enemy/Dead/dead1.png', 'img/2_enemy/3_final_enemy/Dead/dead2.png', 'img/2_enemy/3_final_enemy/Dead/dead3.png', 'img/2_enemy/3_final_enemy/Dead/dead4.png', 'img/2_enemy/3_final_enemy/Dead/dead5.png'];

   END_BOSS_ATTACK_IMAGES = ['img/2_enemy/3_final_enemy/Attack/1.png', 'img/2_enemy/3_final_enemy/Attack/2.png', 'img/2_enemy/3_final_enemy/Attack/3.png', 'img/2_enemy/3_final_enemy/Attack/4.png', 'img/2_enemy/3_final_enemy/Attack/5.png', 'img/2_enemy/3_final_enemy/Attack/6.png'];

   /**
    * Loads the boss animations and starts the boss animation timer.
    * @param {number} damage - The damage dealt by a successful boss attack.
    */
   constructor(damage) {
      super().loadImage('img/2_enemy/3_final_enemy/1.Introduce/1.png');
      this.damage = damage;
      this.loadImages(this.END_BOSS_INTRO_IMAGES);
      this.loadImages(this.END_BOSS_SWIM_IMAGES);
      this.loadImages(this.END_BOSS_ATTACK_IMAGES);
      this.loadImages(this.END_BOSS_HURT_IMAGES);
      this.loadImages(this.END_BOSS_DEAD_IMAGES);
      this.animate();
   }

   /** Starts the boss animation timer. */
   animate() {
      this.animationIntervalId = setInterval(() => {
         this.handleAnimation();
      }, 160);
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

   /** Plays the boss entrance once and marks the introduction as complete. */
   playIntro() {
      this.displayed = true;
      let counter = 0;
      const interval = setInterval(() => {
         this.animateObject(this.END_BOSS_INTRO_IMAGES);
         counter++;
         if (counter === this.END_BOSS_INTRO_IMAGES.length) {
            this.introPassed = true;
            this.stopAnimation(interval);
         }
      }, 160);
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
         BOSS_ATTACK_SOUND.play();
      }
      if (this.currentIndex === 3 && this.world.character.isColliding(this, 20)) this.world.character.hit(this.damage);
      this.attack = false;
   }

   /** Advances the boss swimming animation. */
   playSwimAnimation() {
      this.animateObject(this.END_BOSS_SWIM_IMAGES);
   }
}
