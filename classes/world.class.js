class World {
   character = new Character();
   currentLevel = levelOne;
   canvas;
   ctx;
   keyboard;
   cameraOffsetX = 0;

   bubbleAttack = [];

   constructor(canvas, keyboard) {
      this.ctx = canvas.getContext('2d');
      this.canvas = canvas;
      this.keyboard = keyboard;
      this.setWorld();
      this.draw();
      this.character.applyGravity(this);
      this.checkCollisions();
      this.isObjectOutsideLevel();
   }

   isObjectOutsideLevel() {
      setInterval(() => {
         this.isFishOutside(this.currentLevel.pufferFish);
         this.isFishOutside(this.currentLevel.jellyfish);
         this.isBubbleOutside();
      }, 200);
   }

   isFishOutside(enemyArray) {
      for (let i = enemyArray.length - 1; i >= 0; i--) {
         const enemy = enemyArray[i];
         if (enemy.x + enemy.width <= 0 || enemy.y + enemy.height < 0) {
            enemy.stopAnimation(enemy.movementInterval);
            enemy.stopAnimation(enemy.PLAYED_ANIMATION);
            this.deleteObject(enemyArray, i);
         }
      }
   }

   isJellyOutside() {
      for (let i = this.currentLevel.jellyfish.length - 1; i >= 0; i--) {
         const enemy = this.currentLevel.jellyfish[i];
         if (enemy.x + enemy.width <= 0 || enemy.y + enemy.height < 0) {
            enemy.stopAnimation(enemy.movementInterval);
            enemy.stopAnimation(enemy.PLAYED_ANIMATION);
            this.deleteObject(this.currentLevel.jellyfish, i);
         }
      }
   }

   isBubbleOutside() {
      for (let i = this.bubbleAttack.length - 1; i >= 0; i--) {
         if (this.bubbleAttack[i].x >= this.currentLevel.levelWidth * 1800) {
            this.bubbleAttack[i].stopAnimation(this.bubbleAttack[i].bubbleMovementInterval);
            this.deleteObject(this.bubbleAttack, i);
         }
      }
   }

   checkCollisions() {
      setInterval(() => {
         this.currentLevel.pufferFish.forEach((enemy) => {
            if (enemy instanceof Puffer && !enemy.isDead()) this.isCharacterCollided(enemy);
         });
         this.currentLevel.jellyfish.forEach((enemy) => {
            if (enemy instanceof Jelly && !enemy.isDead()) this.isCharacterCollided(enemy);
         });
         this.bubbleAttack.forEach((bubble, index) => {
            if (bubble instanceof BubbleAttack) this.isEnemyCollided(bubble, index);
         });
         this.currentLevel.coins.forEach((coin, index) => {
            if (coin instanceof Coin) this.isCoinCollided(coin, index);
         });
      }, 200);
   }

   draw() {
      this.drawWorld();
      this.repeatDrawWorld();
   }

   drawWorld() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.translate(this.cameraOffsetX, 0);
      this.addObjectsToMap(this.currentLevel.backgroundObjects);
      this.addToMap(this.character);
      this.addObjectsToMap(this.currentLevel.pufferFish);
      this.addObjectsToMap(this.currentLevel.jellyfish);
      this.addObjectsToMap(this.currentLevel.coins);
      this.addObjectsToMap(this.bubbleAttack);
      this.ctx.translate(-this.cameraOffsetX, 0);
      this.addObjectsToMap(this.currentLevel.statusObject);
      this.drawStatusBarValues();
   }

   repeatDrawWorld() {
      let self = this;
      requestAnimationFrame(function () {
         self.draw();
      });
   }

   setWorld() {
      this.character.world = this;
      this.currentLevel.world = this;
   }

   drawText(ctx, x, y, value) {
      ctx.font = 'bold 48px Luckiest Guy';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(value, x, y);
   }

   drawStatusBarValues() {
      this.drawText(this.ctx, this.currentLevel.statusObject[0].x + 70, this.currentLevel.statusObject[0].y + 80, this.character.poison);
      this.drawText(this.ctx, this.currentLevel.statusObject[1].x + 85, this.currentLevel.statusObject[1].y + 80, this.character.hp);
      this.drawText(this.ctx, this.currentLevel.statusObject[2].x + 90, this.currentLevel.statusObject[2].y + 72, this.character.coins);
   }

   addToMap(e) {
      if (e.otherDirection) {
         this.reflectImage(e);
      }
      e.draw(this.ctx);
      e.drawFrame(this.ctx);
      if (e.otherDirection) {
         this.reflectImageBack(e);
      }
   }

   addObjectsToMap(obj) {
      obj.forEach((e) => {
         this.addToMap(e);
      });
   }

   reflectImage(e) {
      this.ctx.save();
      this.ctx.translate(e.width, 0);
      this.ctx.scale(-1, 1);
      e.x = e.x * -1;
   }

   reflectImageBack(e) {
      e.x = e.x * -1;
      this.ctx.restore();
   }

   isCharacterCollided(e) {
      if (this.character.isColliding(e)) {
         this.character.hit(this.currentLevel.enemyDamage);
      }
   }

   isEnemyCollided(bubble, bubbleIndex) {
      if(!this.checkEmemyHits(this.currentLevel.pufferFish, bubble, bubbleIndex)) {
         this.checkEmemyHits(this.currentLevel.jellyfish, bubble, bubbleIndex);
      };
   }

   checkEmemyHits(enemyArray, bubble, bubbleIndex) {
      for (const ENEMY of enemyArray) {
         if (ENEMY.isColliding(bubble) && !ENEMY.isDead()) {
            ENEMY.hit(this.currentLevel.bubbleDamage);
            this.deleteObject(this.bubbleAttack, bubbleIndex);
            bubble.stopAnimation(bubble.bubbleMovementInterval);
            return true;
         }
      }
      return false;
   }

   isCoinCollided(coin, coinIndex) {
      if (this.character.isColliding(coin)) {
         this.character.coins += 1;
         this.deleteObject(this.currentLevel.coins, coinIndex);
      }
   }

   deleteObject(objects, index) {
      objects.splice(index, 1);
   }
}
