class Jelly extends MovableObject {
   height = 120;
   width = 120;
   stopY = -121;
   collisionOffsetX = 5;
   collisionOffsetY = 14;
   collisionOffsetWidth = 20;
   collisionOffseHeight = 50;

   world;

   movementInterval;
   animationInterval;
   isPuffedUp = false;
   hp = 150;

   JELLY_IMAGES = ['img/2_enemy/2_jelly_fish/Regular damage/lila 1.png', 'img/2_enemy/2_jelly_fish/Regular damage/lila 2.png', 'img/2_enemy/2_jelly_fish/Regular damage/lila 3.png', 'img/2_enemy/2_jelly_fish/Regular damage/lila 4.png'];

   JELLY_IMAGES_HURT_IMAGES = [
      'img/2_enemy/2_jelly_fish/Regular damage/yellow 1.png',
      'img/2_enemy/2_jelly_fish/Regular damage/yellow 2.png',
      'img/2_enemy/2_jelly_fish/Regular damage/yellow 3.png',
      'img/2_enemy/2_jelly_fish/Regular damage/yellow 4.png'
   ];

   JELLY_IMAGES_AFTER_HURT_IMAGES = [];

   JELLY_DEAD_IMAGES = ['img/2_enemy/2_jelly_fish/Dead/Lila/l1.png', 'img/2_enemy/2_jelly_fish/Dead/Lila/l2.png', 'img/2_enemy/2_jelly_fish/Dead/Lila/l3.png', 'img/2_enemy/2_jelly_fish/Dead/Lila/l4.png'];

   constructor(x, y) {
      super().loadImage('img/2_enemy/2_jelly_fish/Regular damage/lila 1.png');
      this.loadImages(this.JELLY_IMAGES);
      this.loadImages(this.JELLY_DEAD_IMAGES);
      this.loadImages(this.JELLY_IMAGES_HURT_IMAGES);
      this.x = 850 + x + Math.random() * 500;
      this.y = y + Math.random() * 300;
      this.speed = 0.3 + Math.random() * 0.6;

      this.animate();
   }

   animate() {
      this.movementInterval = setInterval(() => {
         this.moveLeft(true);
      }, 1000 / 60);

      this.PLAYED_ANIMATION = setInterval(() => {
         if (this.isDead()) {
            this.stopAnimation(this.movementInterval);
            this.playDeadAnimation(this.JELLY_DEAD_IMAGES, this.stopY);
         } else if (this.isHurt()) {
            this.playHurtAnimation(this.JELLY_IMAGES_HURT_IMAGES);
            this.isPuffedUp = true;
         } else {
            this.animateObject(this.JELLY_IMAGES);
         }
      }, 160);
   }
}
