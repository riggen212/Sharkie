class Level {
   pufferFish;
   pufferFishPerLevelPart;
   jellyfish;
   jellyfishPerLevelPart;
   endBoss;
   poisonBottle;
   backgroundObjects;
   levelWidth;
   statusObject;
   world;
   enemyDamage;
   bubbleDamage;
   poisonDamage;
   slapDamage;
   poisonBottlePerLevelPair;
   coins;
   bossTriggerX;

   coinPairValue;
   startCoinX = 550;
   startCoinY = 400;
   coinYPosition;
   symbolX = 20;
   symbolY = 10;
   poisonBottleX = 380;
   poisonBottleY = 380;

   layerStartOne = 0;
   layerStartTwo = 900;

   backgroundFolderPath = 'img/background/legacy/layers/';
   backgroundImages = ['Water', 'Fondo2', 'Fondo1', 'Floor', 'Light'];
   symbols = ['img/marcadores/green/copia100Variant5.png', 'img/marcadores/green/copia100Variant3.png', 'img/marcadores/green/copia100Variant6.png'];

   /**
    * Creates the level sections and the status bar using the supplied settings.
    * @param {Puffer[]} pufferFish - List that holds the pufferfish.
    * @param {Jelly[]} jellyfish - List that holds the jellyfish.
    * @param {BackgroundObject[]} backgroundObjects - List that holds the background layers.
    * @param {StatusBar[]} symbols - List that holds the status bar icons.
    * @param {Coin[]} coins - List that holds the coins.
    * @param {PoisonBottle[]} poisonBottle - List that holds the poison bottles.
    * @param {EndBoss[]} endBoss - List that holds the bosses.
    * @param {object} settings - Level settings such as size, damage, and spawn counts.
    */
   constructor(pufferFish, jellyfish, backgroundObjects, symbols, coins, poisonBottle, endBoss, settings) {
      this.setLevelProperties(pufferFish, jellyfish, backgroundObjects, symbols, coins, poisonBottle, endBoss, settings);
      for (let index = 1; index <= this.levelWidth; index++) {
         let numb = 5;
         this.createLevelPair(index, numb);
      }
      this.createStatusBar();
   }

   /**
    * Stores the level object lists and applies the level settings.
    * @param {Puffer[]} pufferFish - List that holds the pufferfish.
    * @param {Jelly[]} jellyfish - List that holds the jellyfish.
    * @param {BackgroundObject[]} backgroundObjects - List that holds the background layers.
    * @param {StatusBar[]} symbols - List that holds the status bar icons.
    * @param {Coin[]} coins - List that holds the coins.
    * @param {PoisonBottle[]} poisonBottle - List that holds the poison bottles.
    * @param {EndBoss[]} endBoss - List that holds the bosses.
    * @param {object} settings - Level settings such as size, damage, and spawn counts.
    */
   setLevelProperties(pufferFish, jellyfish, backgroundObjects, symbols, coins, poisonBottle, endBoss, settings) {
      this.setLevelObjects(pufferFish, jellyfish, backgroundObjects, symbols, coins, poisonBottle, endBoss);
      this.setLevelSettings(settings);
   }

   /**
    * Stores the object lists used to run and draw the level.
    * @param {Puffer[]} pufferFish - List of pufferfish.
    * @param {Jelly[]} jellyfish - List of jellyfish.
    * @param {BackgroundObject[]} backgroundObjects - List of background layers.
    * @param {StatusBar[]} symbols - List of status bar icons.
    * @param {Coin[]} coins - List of coins.
    * @param {PoisonBottle[]} poisonBottle - List of poison bottles.
    * @param {EndBoss[]} endBoss - List of bosses.
    */
   setLevelObjects(pufferFish, jellyfish, backgroundObjects, symbols, coins, poisonBottle, endBoss) {
      this.pufferFish = pufferFish;
      this.jellyfish = jellyfish;
      this.coins = coins;
      this.backgroundObjects = backgroundObjects;
      this.statusObject = symbols;
      this.poisonBottle = poisonBottle;
      this.endBoss = endBoss;
   }

   /**
    * Copies gameplay settings onto the level.
    * @param {object} settings - The size, damage values, spawn counts, and other level settings.
    */
   setLevelSettings(settings) {
      this.bubbleDamage = settings.bubbleDamage;
      this.levelWidth = settings.levelWidth;
      this.coinPairValue = settings.coinPairValue;
      this.coinYPosition = settings.coinYPosition;
      this.pufferFishPerLevelPart = settings.pufferFishPerLevelPart;
      this.jellyfishPerLevelPart = settings.jellyfishPerLevelPart;
      this.enemyDamage = settings.enemyDamage;
      this.poisonDamage = settings.poisonDamage;
      this.slapDamage = settings.slapDamage;
      this.poisonBottlePerLevelPair = settings.poisonBottlePerLevelPair;
      this.bossTriggerX = settings.bossTriggerX;
      this.endBossDamage = settings.endBossDamage;
   }

   /**
    * Creates two level sections and reverses the order of their image variants on every second
    * pair.
    * @param {number} index - The pair number, starting at one.
    * @param {number} numb - The first background layer's folder number.
    */
   createLevelPair(index, numb) {
      let otherDirection = index % 2 === 0;
      let layer = otherDirection ? 2 : 1;
      this.setLevelPart(numb, layer, otherDirection);
      layer = otherDirection ? 1 : 2;
      this.startCoinX += 400;
      this.setLevelPart(numb, layer, otherDirection);
   }

   /**
    * Builds one section with its background, enemies, and collectibles.
    * @param {number} numb - The first background layer's folder number.
    * @param {number} layer - The background image variant to use.
    * @param {boolean} otherDirection - Whether to mirror the background images.
    */
   setLevelPart(numb, layer, otherDirection) {
      this.createBackgroundPart(numb, layer, this.layerStartOne, otherDirection);
      this.setEnemies(this.pufferFishPerLevelPart, this.jellyfishPerLevelPart, this.layerStartOne, 50);
      this.setCoinPair();
      this.setPoisonBottle(this.layerStartOne + this.poisonBottleX, this.poisonBottleY);
      this.layerStartOne += 900;
      this.layerStartTwo += 900;
   }

   /**
    * Loads the five image layers for one section of the background.
    * @param {number} numb - The first background layer's folder number.
    * @param {number} layer - The background image variant to use.
    * @param {number} layerStart - The section's horizontal position in pixels.
    * @param {boolean} otherDirection - Whether to mirror the images.
    */
   createBackgroundPart(numb, layer, layerStart, otherDirection) {
      for (let i = 0; i < 5; i++) {
         let path = this.backgroundFolderPath + 'layer' + numb + this.backgroundImages[i] + '/frame' + layer + '.png';
         this.backgroundObjects.push(new BackgroundObject(path, layerStart, otherDirection));
         numb--;
      }
   }

   /**
    * Adds the requested number of pufferfish and jellyfish.
    * @param {number} pufferValue - Number of pufferfish to add.
    * @param {number} jellyValue - Number of jellyfish to add.
    * @param {number} x - Base horizontal position in pixels.
    * @param {number} y - Base vertical position in pixels.
    */
   setEnemies(pufferValue, jellyValue, x, y) {
      for (let i = 1; i <= pufferValue; i++) {
         this.pufferFish.push(new Puffer(x, y));
      }
      for (let i = 1; i <= jellyValue; i++) {
         this.jellyfish.push(new Jelly(x, y));
      }
   }

   /** Creates and positions the status bar icons. */
   createStatusBar() {
      for (let i = 0; i < this.symbols.length; i++) {
         if (i == this.symbols.length - 1) {
            this.symbolY += 8;
         }
         let path = this.symbols[i];
         this.statusObject.push(new StatusBar(path, this.symbolX, this.symbolY));
         this.symbolX += 160;
      }
      this.symbolX = 20;
      this.symbolY = 10;
   }

   /**
    * Reads the stored horizontal position for status text.
    * @returns {(number|undefined)} The horizontal position in pixels, if set.
    */
   getTextX() {
      return this.textX;
   }

   /**
    * Reads the stored vertical position for status text.
    * @returns {(number|undefined)} The vertical position in pixels, if set.
    */
   getTextY() {
      return this.textY;
   }

   /** Places a group of coins using the configured spacing and vertical pattern. */
   setCoinPair() {
      this.startCoinY = this.startCoinY - Math.random() * 320;
      for (let i = 0; i < this.coinPairValue; i++) {
         this.coins.push(new Coin(this.startCoinX, this.startCoinY + this.coinYPosition[i]));
         this.startCoinX += 50;
      }
      this.startCoinY = 400;
   }

   /**
    * Places a group of poison bottles using the configured bottle count.
    * @param {number} x - Horizontal position of the first bottle, in pixels.
    * @param {number} y - Vertical position of the first bottle, in pixels.
    */
   setPoisonBottle(x, y) {
      for (let i = 1; i <= this.poisonBottlePerLevelPair; i++) {
         this.poisonBottle.push(new PoisonBottle(x, y));
         x += 230;
         y -= 30;
      }
   }
}
