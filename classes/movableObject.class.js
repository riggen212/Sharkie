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

   hurtImage = 0;
   deadImage = 0;
   idleTime = 0;
   isIdle = false;

   moveLeft() {
      this.x -= this.speed;
   }

   moveRight() {
      this.x += this.speed;
   }

   moveUp() {
      this.y -= this.speed;
   }

   moveDown() {
      this.y += this.speed;
   }

   isColliding(e, range) {
      return (
         this.x + this.collisionOffsetX + (this.width - this.collisionOffsetWidth) > e.x + e.collisionOffsetX - range &&
         this.y + this.collisionOffsetY + (this.height - this.collisionOffsetHeight) > e.y + e.collisionOffsetY &&
         this.x + this.collisionOffsetX < e.x + e.collisionOffsetX + (e.width - e.collisionOffsetWidth) &&
         this.y + this.collisionOffsetY < e.y + e.collisionOffsetY + (e.height - e.collisionOffsetHeight)
      );
   }

   hit(damage) {
      this.hurt = true;
      this.hp -= damage;
      if (this.hp < 0) {
         this.hp = 0;
      } else {
         this.lastHit = new Date().getTime();
      }
   }

   isHurt() {
      let timePassed = new Date().getTime() - this.lastHit;
      timePassed = timePassed / 1000;
      return timePassed < 5;
   }

   isDead() {
      return this.hp == 0;
   }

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

   animateObject(images) {
      let index = this.currentImage % images.length;
      let path = images[index];
      this.img = this.imageCache[path];
      this.currentImage++;
      return index;
   }

   animate(images) {
      this.currentImage = 0;
      setInterval(() => {
         this.animateObject(images);
      }, 160);
   }

   resetIdleProperties() {
      this.idleTime = 0;
      this.isIdle = false;
   }

   playHurtAnimation(imageArray) {
      this.resetIdleProperties();
      if (this.hurtImage === 0) this.currentImage = 0;
      if (this.currentImage === 0 && this instanceof Puffer) {
         PUFFER_INFLATE_SOUND.currentTime = 0;
         PUFFER_INFLATE_SOUND.play();
      }
      this.animateObject(imageArray);
      this.hurtImage++;
      if (this.hurtImage === imageArray.length) {
         this.lastHit = 0;
         this.hurtImage = 0;
      }
   }

   playDeadAnimation(imageArray, stopY) {
      this.resetIdleProperties();
      this.startDeadAnimation();
      this.animateObject(imageArray);
      this.deadImage++;
      this.finishDeathAnimation(imageArray, stopY);
   }

   startDeadAnimation() {
      if (this.deadImage === 0) {
         this.currentImage = 0;
         this.playDeathSound();
      }
   }

   finishDeathAnimation(imageArray, stopY) {
      if (this.deadImage === imageArray.length) {
         this.lastHit = 0;
         this.deadImage = 0;
         this.stopAnimation(this.animationIntervalId);
         this.handleDeathAscent(stopY);
      }
   }

   playDeathSound() {
      if (this.currentImage === 0) {
         ENEMY_MOVES_UP_SOUND.currentTime = 0;
         ENEMY_MOVES_UP_SOUND.play();
      }
   }

   handleDeathAscent(stopY) {
      this.speedY = 0;
      const interval = setInterval(() => {
         if (this.y > stopY) {
            this.moveUp();
         } else {
            this.stopAnimation(interval);
            if ((this instanceof Character && lose) || (this instanceof EndBoss && win)) showEndScreen();
         }
      }, 20);
   }
}
