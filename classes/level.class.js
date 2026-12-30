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

   backgroundFolderPath = 'img/3_background/legacy/layers/';
   backgroundImages = ['_water/d', '_fondo_2/d', '_fondo_1/d', '_floor/d', '_light/'];
   symbols = ['img/4_marcadores/green/100_copia_5.png', 'img/4_marcadores/green/100_copia_3.png', 'img/4_marcadores/green/100_copia_6.png'];

   constructor(pufferFish, jellyfish, backgroundObjects, symbols, coins, poisonBottle, endBoss, settings) {
      this.setLevelProperties(pufferFish, jellyfish, backgroundObjects, symbols, coins, poisonBottle, endBoss, settings);
      for (let index = 1; index <= this.levelWidth; index++) {
         let numb = 5;
         this.createLevelPair(index, numb);
      }
      this.createStatusBar();
   }

   setLevelProperties(pufferFish, jellyfish, backgroundObjects, symbols, coins, poisonBottle, endBoss, settings) {
      this.setLevelObjects(pufferFish, jellyfish, backgroundObjects, symbols, coins, poisonBottle, endBoss);
      this.setLevelSettings(settings);
   }

   setLevelObjects(pufferFish, jellyfish, backgroundObjects, symbols, coins, poisonBottle, endBoss) {
      this.pufferFish = pufferFish;
      this.jellyfish = jellyfish;
      this.coins = coins;
      this.backgroundObjects = backgroundObjects;
      this.statusObject = symbols;
      this.poisonBottle = poisonBottle;
      this.endBoss = endBoss;
   }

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

   createLevelPair(index, numb) {
      let otherDirection = index % 2 === 0;
      let layer = otherDirection ? 2 : 1;
      this.setLevelPart(numb, layer, otherDirection);
      layer = otherDirection ? 1 : 2;
      this.startCoinX += 400;
      this.setLevelPart(numb, layer, otherDirection);
   }

   setLevelPart(numb, layer, otherDirection) {
      this.createBackgroundPart(numb, layer, this.layerStartOne, otherDirection);
      this.setEnemies(this.pufferFishPerLevelPart, this.jellyfishPerLevelPart, this.layerStartOne, 50);
      this.setCoinPair();
      this.setPoisonBottle(this.layerStartOne + this.poisonBottleX, this.poisonBottleY);
      this.layerStartOne += 900;
      this.layerStartTwo += 900;
   }

   createBackgroundPart(numb, layer, layerStart, otherDirection) {
      for (let i = 0; i < 5; i++) {
         let path = this.backgroundFolderPath + numb + this.backgroundImages[i] + layer + '.png';
         this.backgroundObjects.push(new BackgroundObject(path, layerStart, otherDirection));
         numb--;
      }
   }

   setEnemies(pufferValue, jellyValue, x, y) {
      for (let i = 1; i <= pufferValue; i++) {
         this.pufferFish.push(new Puffer(x, y));
      }
      for (let i = 1; i <= jellyValue; i++) {
         this.jellyfish.push(new Jelly(x, y));
      }
   }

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

   getTextX() {
      return this.textX;
   }

   getTextY() {
      return this.textY;
   }

   setCoinPair() {
      this.startCoinY = this.startCoinY - Math.random() * 320;
      for (let i = 0; i < this.coinPairValue; i++) {
         this.coins.push(new Coin(this.startCoinX, this.startCoinY + this.coinYPosition[i]));
         this.startCoinX += 50;
      }
      this.startCoinY = 400;
   }

   setPoisonBottle(x, y) {
      for (let i = 1; i <= this.poisonBottlePerLevelPair; i++) {
         this.poisonBottle.push(new PoisonBottle(x, y));
         x += 230;
         y -= 30;
      }
   }
}
