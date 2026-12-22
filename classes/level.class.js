class Level {
   pufferFish;
   pufferFishPerLevelPart;
   jellyfish;
   jellyFishPerLevelPart;
   endBoss;
   poisonBottle;
   backgroundObjects;
   levelWidth;
   statusObject;
   world;
   enemyDamage;
   bubbleDamage;
   poisonBubbleDamage;
   poisonDamage;
   posionBottlePerLevelPair;
   coins;
   bossTriggerX;

   coinPairValue;
   startCoinX = 550;
   startCoinY = 400;
   coinYPosition;
   symboleX = 20;
   symboleY = 10;
   poisonBottleX = 380;
   poisonBottleY = 380;

   layerStartOne = 0;
   layerStartTwo = 900;

   backgroundFolderPath = 'img/3_background/legacy/layers/';
   backgroundImgages = ['_water/d', '_fondo_2/d', '_fondo_1/d', '_floor/d', '_light/'];
   symboles = ['img/4_marcadores/green/100_copia_5.png', 'img/4_marcadores/green/100_copia_3.png', 'img/4_marcadores/green/100_copia_6.png'];

   constructor(pufferFish, jellyFish, backgroundObjects, symboles, coins, poisonBottle, endBoss, settings) {
      this.setLevelProperties(pufferFish, jellyFish, backgroundObjects, symboles, coins, poisonBottle, endBoss, settings);
      for (let index = 1; index <= this.levelWidth; index++) {
         let numb = 5;
         this.createLevelPair(index, numb);
      }
      this.createStatusBar();
   }

   setLevelProperties(pufferFish, jellyFish, backgroundObjects, symboles, coins, poisonBottle, endBoss, settings) {
      this.setLevelObjects(pufferFish, jellyFish, backgroundObjects, symboles, coins, poisonBottle, endBoss);
      this.setLevelSettings(settings);
   }

   setLevelObjects(pufferFish, jellyFish, backgroundObjects, symboles, coins, poisonBottle, endBoss) {
      this.pufferFish = pufferFish;
      this.jellyfish = jellyFish;
      this.coins = coins;
      this.backgroundObjects = backgroundObjects;
      this.statusObject = symboles;
      this.poisonBottle = poisonBottle;
      this.endBoss = endBoss;
   }

   setLevelSettings(settings) {
      this.bubbleDamage = settings.bubbleDamage;
      this.levelWidth = settings.levelWidth;
      this.coinPairValue = settings.coinPairValue;
      this.coinYPosition = settings.coinYPosition;
      this.pufferFishPerLevelPart = settings.pufferFishPerLevelPart;
      this.jellyFishPerLevelPart = settings.jellyFishPerLevelPart;
      this.enemyDamage = settings.enemyDamage;
      this.poisonDamage = settings.poisonDamage;
      this.posionBottlePerLevelPair = settings.poisonBottlePerLevelPair;
      this.bossTriggerX = settings.bossTriggerX;
      this.endBossDamage = settings.endBossDamage;
      this.poisonBubbleDamage = settings.poisonBubbleDamage;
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
      this.setEnemies(this.pufferFishPerLevelPart, this.jellyFishPerLevelPart, this.layerStartOne, 50);
      this.setCoinPair();
      this.setPoisonBottle(this.layerStartOne + this.poisonBottleX, this.poisonBottleY);
      this.layerStartOne += 900;
      this.layerStartTwo += 900;
   }

   createBackgroundPart(numb, layer, layerStart, otherDirection) {
      for (let i = 0; i < 5; i++) {
         let path = this.backgroundFolderPath + numb + this.backgroundImgages[i] + layer + '.png';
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
      for (let i = 0; i < this.symboles.length; i++) {
         if (i == this.symboles.length - 1) {
            this.symboleY += 8;
         }
         let path = this.symboles[i];
         this.statusObject.push(new StatusBar(path, this.symboleX, this.symboleY));
         this.symboleX += 160;
      }
      this.symboleX = 20;
      this.symboleY = 10;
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
      for (let i = 1; i <= this.posionBottlePerLevelPair; i++) {
         this.poisonBottle.push(new PoisonBottle(x, y));
         x += 230;
         y -= 30;
      }
   }
}
