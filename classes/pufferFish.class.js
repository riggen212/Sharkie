class Puffer extends MovableObject {
   height = 120;
   width = 120;
   stopY = -121;
   collisionOffsetX = 5;
   collisionOffsetY = 14;
   collisionOffsetWidth = 20;
   collisionOffsetHeight = 50;

   world;
   isPuffedUp = false;

   PUFFER_IMAGES = ['img/2_enemy/1_puffer_fish/1_swim/1.swim1.png', 'img/2_enemy/1_puffer_fish/1_swim/1.swim2.png', 'img/2_enemy/1_puffer_fish/1_swim/1.swim3.png', 'img/2_enemy/1_puffer_fish/1_swim/1.swim4.png', 'img/2_enemy/1_puffer_fish/1_swim/1.swim5.png'];

   PUFFER_HURT_IMAGES = ['img/2_enemy/1_puffer_fish/2_transition/1.transition1.png', 'img/2_enemy/1_puffer_fish/2_transition/1.transition2.png', 'img/2_enemy/1_puffer_fish/2_transition/1.transition3.png', 'img/2_enemy/1_puffer_fish/2_transition/1.transition4.png', 'img/2_enemy/1_puffer_fish/2_transition/1.transition5.png'];

   PUFFER_AFTER_HURT_IMAGES = ['img/2_enemy/1_puffer_fish/3_bubbleeswim/1.bubbleswim1.png', 'img/2_enemy/1_puffer_fish/3_bubbleeswim/1.bubbleswim2.png', 'img/2_enemy/1_puffer_fish/3_bubbleeswim/1.bubbleswim3.png', 'img/2_enemy/1_puffer_fish/3_bubbleeswim/1.bubbleswim4.png', 'img/2_enemy/1_puffer_fish/3_bubbleeswim/1.bubbleswim5.png'];

   DEAD_IMAGES = ['img/2_enemy/1_puffer_fish/4_die/1.dead 1.png', 'img/2_enemy/1_puffer_fish/4_die/1.dead 2.png', 'img/2_enemy/1_puffer_fish/4_die/1.dead 3.png'];

   constructor(x, y) {
      super().loadImage('img/2_enemy/1_puffer_fish/1_swim/1.swim1.png');
      this.loadImages(this.PUFFER_IMAGES);
      this.loadImages(this.PUFFER_HURT_IMAGES);
      this.loadImages(this.PUFFER_AFTER_HURT_IMAGES);
      this.loadImages(this.DEAD_IMAGES);
      this.x = 700 + x + Math.random() * 500;
      this.y = y + Math.random() * 220;
      this.speed = 0.3 + Math.random() * 0.5;

      this.animate();
   }

   animate() {
      this.startMovementTimer();
      this.startAnimationTimer();
   }

   startMovementTimer() {
      this.movementIntervalId = setInterval(() => {
         this.moveLeft();
      }, 1000 / 60);
   }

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

   handleHurtAnimation() {
      this.playHurtAnimation(this.PUFFER_HURT_IMAGES);
      this.isPuffedUp = true;
   }

   playPuffedSwimAnimation() {
      this.animateObject(this.PUFFER_AFTER_HURT_IMAGES);
   }

   playSwimAnimation() {
      this.animateObject(this.PUFFER_IMAGES);
   }
}
