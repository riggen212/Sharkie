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
         this.isFishOutside();
         this.isBubbleOutside();
      }, 200);
   }

   isFishOutside() {
      for (let i = this.currentLevel.enemies.length - 1; i >= 0; i--) {
         if (this.currentLevel.enemies[i].x + this.currentLevel.enemies[i].width <= 0) {
            this.currentLevel.enemies[i].stopAnimation(this.currentLevel.enemies[i].movementInterval);
            this.currentLevel.enemies[i].stopAnimation(this.currentLevel.enemies[i].animationInterval);
            this.deleteObject(this.currentLevel.enemies, i);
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
         this.currentLevel.enemies.forEach((enemy) => {
            if (enemy instanceof Fish) this.isCharacterCollided(enemy);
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
      this.addObjectsToMap(this.currentLevel.enemies);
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
      this.currentLevel.enemies.forEach((e, enemyIndex) => {
         if (e instanceof Fish)
            if (e.isColliding(bubble)) {
               e.hp -= this.currentLevel.bubbleDamage;
               this.deleteObject(this.bubbleAttack, bubbleIndex);
               if (e.hp <= 0) {
                  this.deleteObject(this.currentLevel.enemies, enemyIndex);
                  e.stopAnimation(e.movementInterval);
                  e.stopAnimation(e.animationInterval);
               }
               bubble.stopAnimation(bubble.bubbleMovementInterval);
            }
      });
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
