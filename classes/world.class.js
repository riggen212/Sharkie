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

   /**
    * Sets up the game world, draws the first frame, and starts the gameplay checks.
    * @param {HTMLCanvasElement} canvas - The canvas that displays the game.
    * @param {Keyboard} keyboard - The current movement and attack input states.
    * @param {Level} newGame - The level to run.
    */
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

   /**
    * Starts checking Sharkie's position and spawns the boss at the trigger point.
    * The timer callback spawns the boss when Sharkie reaches its trigger point.
    */
   checkBossAppearance() {
      this.bossAppearanceIntervalId = setInterval(() => {
         if (this.character.x + this.character.width >= this.currentLevel.bossTriggerX) {
            const boss = new EndBoss(50);
            this.bossAvailable = true;
            boss.world = this;
            this.currentLevel.endBoss.push(boss);
            playGameSound(BOSS_INTRO_SOUND);
            clearInterval(this.bossAppearanceIntervalId);
         }
      }, 1000 / 60);
   }

   /**
    * Starts a timer that removes enemies and bubbles outside their level limits.
    * The timer callback checks for enemies and bubbles that have left the level.
    */
   isObjectOutsideLevel() {
      this.outsideLevelIntervalId = setInterval(() => {
         this.isFishOutside(this.currentLevel.pufferFish);
         this.isFishOutside(this.currentLevel.jellyfish);
         this.isBubbleOutside(this.bubbleAttack);
         this.isBubbleOutside(this.poisonAttack);
      }, 200);
   }

   /**
    * Removes enemies that have moved off the left or top edge.
    * @param {(Puffer|Jelly)[]} enemyArray - The enemy list to check and update.
    */
   isFishOutside(enemyArray) {
      for (let i = enemyArray.length - 1; i >= 0; i--) {
         const enemy = enemyArray[i];
         if (enemy.x + enemy.width <= 0 || enemy.y + enemy.height < 0) {
            enemy.stopAnimation(enemy.movementIntervalId);
            enemy.stopAnimation(enemy.animationIntervalId);
            enemy.stopAnimation(enemy.deathAscentIntervalId);
            this.deleteObject(enemyArray, i);
         }
      }
   }

   /**
    * Removes bubbles that have left the level on either side.
    * @param {(BubbleAttack|PoisonAttack)[]} bubbleArray - The bubble list to check and update.
    */
   isBubbleOutside(bubbleArray) {
      for (let i = bubbleArray.length - 1; i >= 0; i--) {
         const bubble = bubbleArray[i];
         if (bubble.x + bubble.width <= 0 || bubble.x >= this.currentLevel.levelWidth * 1800) {
            bubble.stopAnimation(bubble.movementIntervalId);
            this.deleteObject(bubbleArray, i);
         }
      }
   }

   /**
    * Starts the timer that checks enemy, bubble, and collectible collisions.
    * The timer callback checks for collisions once per timer tick.
    */
   startCollisionTimer() {
      this.collisionIntervalId = setInterval(() => {
         this.handleCharacterEnemyCollisions();
         this.handleBubbleCollisions();
         this.handleCollectibleCollisions();
      }, 120);
   }

   /**
    * Checks Sharkie's collisions with living regular enemies and the boss.
    * The list callback checks Sharkie’s contact with one living pufferfish.
    * The list callback checks Sharkie’s contact with one living jellyfish.
    * The list callback checks whether Sharkie is within reach of one boss.
    */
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

   /** Checks regular bubbles against regular enemies and poison bubbles against the boss. */
   handleBubbleCollisions() {
      for (let i = this.bubbleAttack.length - 1; i >= 0; i--) {
         if (this.bubbleAttack[i] instanceof BubbleAttack) this.handleEnemyBubbleCollision(this.bubbleAttack[i], i);
      }
      for (let i = this.poisonAttack.length - 1; i >= 0; i--) {
         if (this.poisonAttack[i] instanceof PoisonAttack) this.handleEndBossBubbleCollision(this.poisonAttack[i], i);
      }
   }

   /**
    * Checks whether Sharkie has picked up a coin or a poison bottle.
    * The list callback checks whether Sharkie collects one coin.
    * The list callback checks whether Sharkie collects one poison bottle.
    */
   handleCollectibleCollisions() {
      this.currentLevel.coins.forEach((coin, index) => {
         if (coin instanceof Coin) this.handleCoinCollision(coin, index);
      });
      this.currentLevel.poisonBottle.forEach((poisonBottle, index) => {
         if (poisonBottle instanceof PoisonBottle) this.handlePoisonBottleCollision(poisonBottle, index);
      });
   }

   /** Draws the current game frame and schedules the next one. */
   draw() {
      this.drawWorld();
      this.repeatDrawWorld();
   }

   /** Clears the canvas, draws the level using the camera offset, and draws the status bar. */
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

   /** Draws the enemies and their health bars in the current level. */
   drawEnemies() {
      this.addObjectsToMap(this.currentLevel.pufferFish);
      this.addObjectsToMap(this.currentLevel.jellyfish);
      this.addObjectsToMap(this.currentLevel.endBoss);
      this.drawEnemyHealthBars();
   }

   /** Draws health bars at the enemies' positions after their sprites have been drawn. */
   drawEnemyHealthBars() {
      this.currentLevel.pufferFish.forEach((enemy) => enemy.healthBar.draw(this.ctx, enemy));
      this.currentLevel.jellyfish.forEach((enemy) => enemy.healthBar.draw(this.ctx, enemy));
      this.currentLevel.endBoss.forEach((boss) => {
         if (boss.introPassed) boss.healthBar.draw(this.ctx, boss);
      });
   }

   /** Draws the remaining coins and poison bottles. */
   drawCollectibles() {
      this.addObjectsToMap(this.currentLevel.coins);
      this.addObjectsToMap(this.currentLevel.poisonBottle);
   }

   /** Draws the active regular and poison bubbles. */
   drawAttacks() {
      this.addObjectsToMap(this.bubbleAttack);
      this.addObjectsToMap(this.poisonAttack);
   }

   /** Draws Sharkie on the canvas. */
   drawCharacter() {
      this.addToMap(this.character);
   }

   /** Draws the background layers for the current level. */
   drawBackground() {
      this.addObjectsToMap(this.currentLevel.backgroundObjects);
   }

   /** Draws the status icons and their current values. */
   drawStatusBar() {
      this.addObjectsToMap(this.currentLevel.statusObject);
      this.drawStatusBarValues();
   }

   /**
    * Schedules the next canvas frame and stores its request ID.
    * The frame callback draws the next frame of the game.
    */
   repeatDrawWorld() {
      let self = this;
      this.drawFrameId = requestAnimationFrame(function () {
         self.draw();
      });
   }

   /** Gives Sharkie and the current level a reference to this world. */
   setWorld() {
      this.character.world = this;
      this.currentLevel.world = this;
   }

   /**
    * Draws a status value at the given canvas position.
    * @param {CanvasRenderingContext2D} ctx - The canvas drawing context.
    * @param {number} x - Horizontal position on the canvas, in pixels.
    * @param {number} y - Vertical position on the canvas, in pixels.
    * @param {number} value - The status value to display.
    */
   drawText(ctx, x, y, value) {
      ctx.font = 'bold 48px Luckiest Guy';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(value, x, y);
   }

   /** Draws the current poison count, health, and coin count. */
   drawStatusBarValues() {
      this.drawText(this.ctx, this.currentLevel.statusObject[0].x + 70, this.currentLevel.statusObject[0].y + 80, this.character.poison);
      this.drawText(this.ctx, this.currentLevel.statusObject[1].x + 85, this.currentLevel.statusObject[1].y + 80, this.character.hp);
      this.drawText(this.ctx, this.currentLevel.statusObject[2].x + 90, this.currentLevel.statusObject[2].y + 72, this.character.coins);
   }

   /**
    * Draws an object and its collision outline, mirroring it when needed.
    * @param {DrawableObject} e - The object to draw.
    */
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

   /**
    * Draws each object in the supplied list.
    * The list callback draws one object on the map.
    * @param {DrawableObject[]} obj - The objects to draw.
    */
   addObjectsToMap(obj) {
      obj.forEach((e) => {
         this.addToMap(e);
      });
   }

   /**
    * Mirrors the canvas and adjusts the object's horizontal position before drawing.
    * @param {MovableObject} e - The object to draw mirrored.
    */
   reflectImage(e) {
      this.ctx.save();
      this.ctx.translate(e.width, 0);
      this.ctx.scale(-1, 1);
      e.x = e.x * -1;
   }

   /**
    * Restores the object's horizontal position and the original canvas transform.
    * @param {MovableObject} e - The object whose position was changed for drawing.
    */
   reflectImageBack(e) {
      e.x = e.x * -1;
      this.ctx.restore();
   }

   /**
    * Handles enemy contact or triggers a boss attack when Sharkie is within reach.
    * @param {MovableObject} e - The enemy to check against Sharkie.
    */
   handleCharacterEnemyCollision(e) {
      if (e instanceof EndBoss) {
         if (this.character.isColliding(e, e.range)) e.attack = true;
      } else if (e instanceof Jelly) {
         if (e.checkCharacterContact(this.character.isColliding(e, 0))) this.character.hit(this.currentLevel.enemyDamage);
      } else if (this.character.isColliding(e, 0)) {
         this.character.hit(this.currentLevel.enemyDamage);
      }
   }

   /**
    * Checks a regular bubble for a hit on a pufferfish or jellyfish.
    * @param {BubbleAttack} bubble - The regular bubble to check.
    * @param {number} bubbleIndex - The bubble's index in the regular bubble list.
    */
   handleEnemyBubbleCollision(bubble, bubbleIndex) {
      if (!this.handleBubbleHit(this.currentLevel.pufferFish, bubble, bubbleIndex, this.currentLevel.bubbleDamage, this.bubbleAttack)) {
         this.handleBubbleHit(this.currentLevel.jellyfish, bubble, bubbleIndex, this.currentLevel.bubbleDamage, this.bubbleAttack);
      }
   }

   /**
    * Checks a poison bubble for a hit on the boss.
    * @param {PoisonAttack} bubble - The poison bubble to check.
    * @param {number} bubbleIndex - The bubble's index in the poison bubble list.
    */
   handleEndBossBubbleCollision(bubble, bubbleIndex) {
      this.handleBubbleHit(this.currentLevel.endBoss, bubble, bubbleIndex, this.currentLevel.poisonDamage, this.poisonAttack);
   }

   /**
    * Damages the first living enemy hit, plays the hit sound, and removes the bubble.
    * @param {MovableObject[]} enemyArray - The enemies that this bubble can hit.
    * @param {(BubbleAttack|PoisonAttack)} bubble - The bubble to check.
    * @param {number} bubbleIndex - The bubble's index in its list.
    * @param {number} damage - The damage to deal on a hit.
    * @param {(BubbleAttack|PoisonAttack)[]} bubbleArray - The list to remove the bubble from.
    * @returns {boolean} True when the bubble hits a living enemy.
    */
   handleBubbleHit(enemyArray, bubble, bubbleIndex, damage, bubbleArray) {
      for (const enemy of enemyArray) {
         if (enemy.isColliding(bubble, 0) && !enemy.isDead()) {
            enemy.hit(damage);
            ENEMY_DAMAGE_SOUND.currentTime = 0;
            playGameSound(ENEMY_DAMAGE_SOUND);
            this.deleteObject(bubbleArray, bubbleIndex);
            bubble.stopAnimation(bubble.movementIntervalId);
            return true;
         }
      }
      return false;
   }

   /**
    * Adds one coin to Sharkie's count and removes the coin when collected.
    * @param {Coin} coin - The coin to check.
    * @param {number} coinIndex - The coin's index in the level's coin list.
    */
   handleCoinCollision(coin, coinIndex) {
      if (this.character.isColliding(coin, 0)) {
         COLLECT_COIN_SOUND.currentTime = 0;
         playGameSound(COLLECT_COIN_SOUND);
         this.character.coins += 1;
         this.deleteObject(this.currentLevel.coins, coinIndex);
      }
   }

   /**
    * Adds one dose of poison and removes the bottle when collected.
    * @param {PoisonBottle} poisonBottle - The bottle to check.
    * @param {number} bottleIndex - The bottle's index in the level's bottle list.
    */
   handlePoisonBottleCollision(poisonBottle, bottleIndex) {
      if (this.character.isColliding(poisonBottle, 0)) {
         COLLECT_POISON_SOUND.currentTime = 0;
         playGameSound(COLLECT_POISON_SOUND);
         this.character.poison += 1;
         this.deleteObject(this.currentLevel.poisonBottle, bottleIndex);
      }
   }

   /**
    * Removes the object at the given index from its list.
    * @param {DrawableObject[]} objects - The list to update.
    * @param {number} index - The position of the object to remove.
    */
   deleteObject(objects, index) {
      objects.splice(index, 1);
   }
}
