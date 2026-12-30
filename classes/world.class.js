class World {
   character = new Character();
   currentLevel;
   canvas;
   ctx;
   keyboard;
   cameraOffsetX = 0;

   bubbleAttack = [];
   poisonAttack = [];
   collisionIntervalId;
   bossAppearanceIntervalId;
   outsideLevelIntervalId;
   drawFrameId;

   constructor(canvas, keyboard, newGame) {
      this.currentLevel = newGame;
      this.ctx = canvas.getContext('2d');
      this.canvas = canvas;
      this.keyboard = keyboard;
      this.setWorld();
      this.draw();
      this.character.applyGravity(this);
      this.startCollisionTimer();
      this.isObjectOutsideLevel();
      this.checkBossAppearance();
   }

   checkBossAppearance() {
      this.bossAppearanceIntervalId = setInterval(() => {
         if (this.character.x + this.character.width >= this.currentLevel.bossTriggerX) {
            const boss = new EndBoss(50);
            this.bossAvailable = true;
            boss.world = this;
            this.currentLevel.endBoss.push(boss);
            BOSS_INTRO_SOUND.play();
            clearInterval(this.bossAppearanceIntervalId);
         }
      }, 1000 / 60);
   }

   isObjectOutsideLevel() {
      this.outsideLevelIntervalId = setInterval(() => {
         this.isFishOutside(this.currentLevel.pufferFish);
         this.isFishOutside(this.currentLevel.jellyfish);
         this.isBubbleOutside(this.bubbleAttack);
         this.isBubbleOutside(this.poisonAttack);
      }, 200);
   }

   isFishOutside(enemyArray) {
      for (let i = enemyArray.length - 1; i >= 0; i--) {
         const enemy = enemyArray[i];
         if (enemy.x + enemy.width <= 0 || enemy.y + enemy.height < 0) {
            enemy.stopAnimation(enemy.movementIntervalId);
            enemy.stopAnimation(enemy.animationIntervalId);
            this.deleteObject(enemyArray, i);
         }
      }
   }

   isJellyOutside() {
      for (let i = this.currentLevel.jellyfish.length - 1; i >= 0; i--) {
         const enemy = this.currentLevel.jellyfish[i];
         if (enemy.x + enemy.width <= 0 || enemy.y + enemy.height < 0) {
            enemy.stopAnimation(enemy.movementIntervalId);
            enemy.stopAnimation(enemy.animationIntervalId);
            this.deleteObject(this.currentLevel.jellyfish, i);
         }
      }
   }

   isBubbleOutside(bubbleArray) {
      for (let i = bubbleArray.length - 1; i >= 0; i--) {
         if (bubbleArray[i].x >= this.currentLevel.levelWidth * 1800) {
            bubbleArray[i].stopAnimation(bubbleArray[i].movementIntervalId);
            this.deleteObject(bubbleArray, i);
         }
      }
   }

   startCollisionTimer() {
      this.collisionIntervalId = setInterval(() => {
         this.handleCharacterEnemyCollisions();
         this.handleBubbleCollisions();
         this.handleCollectibleCollisions();
      }, 120);
   }

   handleCharacterEnemyCollisions() {
      this.currentLevel.pufferFish.forEach((enemy) => {
         if (enemy instanceof Puffer && !enemy.isDead()) this.handleCharacterEnemyCollision(enemy);
      });
      this.currentLevel.jellyfish.forEach((enemy) => {
         if (enemy instanceof Jelly && !enemy.isDead()) this.handleCharacterEnemyCollision(enemy);
      });
      this.currentLevel.endBoss.forEach((boss) => {
         if (boss instanceof EndBoss) this.handleCharacterEnemyCollision(boss);
      });
   }

   handleBubbleCollisions() {
      for (let i = this.bubbleAttack.length - 1; i >= 0; i--) {
         if (this.bubbleAttack[i] instanceof BubbleAttack) this.handleEnemyBubbleCollision(this.bubbleAttack[i], i);
      }
      for (let i = this.poisonAttack.length - 1; i >= 0; i--) {
         if (this.poisonAttack[i] instanceof PoisonAttack) this.handleEndBossBubbleCollision(this.poisonAttack[i], i);
      }
   }

   handleCollectibleCollisions() {
      this.currentLevel.coins.forEach((coin, index) => {
         if (coin instanceof Coin) this.handleCoinCollision(coin, index);
      });
      this.currentLevel.poisonBottle.forEach((poisonBottle, index) => {
         if (poisonBottle instanceof PoisonBottle) this.handlePoisonBottleCollision(poisonBottle, index);
      });
   }

   draw() {
      this.drawWorld();
      this.repeatDrawWorld();
   }

   drawWorld() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.translate(this.cameraOffsetX, 0);
      this.drawBackground();
      this.drawEnemies();
      this.drawCollectibles();
      this.drawAttacks();
      this.drawCharacter();
      this.ctx.translate(-this.cameraOffsetX, 0);
      this.drawStatusBar();
   }

   drawEnemies() {
      this.addObjectsToMap(this.currentLevel.pufferFish);
      this.addObjectsToMap(this.currentLevel.jellyfish);
      this.addObjectsToMap(this.currentLevel.endBoss);
   }

   drawCollectibles() {
      this.addObjectsToMap(this.currentLevel.coins);
      this.addObjectsToMap(this.currentLevel.poisonBottle);
   }

   drawAttacks() {
      this.addObjectsToMap(this.bubbleAttack);
      this.addObjectsToMap(this.poisonAttack);
   }

   drawCharacter() {
      this.addToMap(this.character);
   }

   drawBackground() {
      this.addObjectsToMap(this.currentLevel.backgroundObjects);
   }

   drawStatusBar() {
      this.addObjectsToMap(this.currentLevel.statusObject);
      this.drawStatusBarValues();
   }

   repeatDrawWorld() {
      let self = this;
      this.drawFrameId = requestAnimationFrame(function () {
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

   handleCharacterEnemyCollision(e) {
      if (e instanceof EndBoss) {
         if (this.character.isColliding(e, e.range)) e.attack = true;
      } else if (this.character.isColliding(e, 0)) {
         this.character.hit(this.currentLevel.enemyDamage);
      }
      if (e instanceof Jelly && this.character.isColliding(e, 0)) {
         JELLY_STING_SOUND.currentTime = 0;
         JELLY_STING_SOUND.play();
      }
   }

   handleEnemyBubbleCollision(bubble, bubbleIndex) {
      if (!this.handleBubbleHit(this.currentLevel.pufferFish, bubble, bubbleIndex, this.currentLevel.bubbleDamage, this.bubbleAttack)) {
         this.handleBubbleHit(this.currentLevel.jellyfish, bubble, bubbleIndex, this.currentLevel.bubbleDamage, this.bubbleAttack);
      }
   }

   handleEndBossBubbleCollision(bubble, bubbleIndex) {
      this.handleBubbleHit(this.currentLevel.endBoss, bubble, bubbleIndex, this.currentLevel.poisonDamage, this.poisonAttack);
   }

   handleBubbleHit(enemyArray, bubble, bubbleIndex, damage, bubbleArray) {
      for (const enemy of enemyArray) {
         if (enemy.isColliding(bubble, 0) && !enemy.isDead()) {
            enemy.hit(damage);
            ENEMY_DAMAGE_SOUND.currentTime = 0;
            ENEMY_DAMAGE_SOUND.play();
            this.deleteObject(bubbleArray, bubbleIndex);
            bubble.stopAnimation(bubble.movementIntervalId);
            return true;
         }
      }
      return false;
   }

   handleCoinCollision(coin, coinIndex) {
      if (this.character.isColliding(coin, 0)) {
         COLLECT_COIN_SOUND.currentTime = 0;
         COLLECT_COIN_SOUND.play();
         this.character.coins += 1;
         this.deleteObject(this.currentLevel.coins, coinIndex);
      }
   }

   handlePoisonBottleCollision(poisonBottle, bottleIndex) {
      if (this.character.isColliding(poisonBottle, 0)) {
         COLLECT_POISON_SOUND.currentTime = 0;
         COLLECT_POISON_SOUND.play();
         this.character.poison += 1;
         this.deleteObject(this.currentLevel.poisonBottle, bottleIndex);
      }
   }

   deleteObject(objects, index) {
      objects.splice(index, 1);
   }
}
