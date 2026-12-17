class Level {
   pufferFish;
   pufferFishPerLevelPart;
   jellyfish;
   jellyFishPerLevelPart;
   backgroundObjects;
   levelWidth;
   statusObject;
   world;
   enemyDamage;
   bubbleDamage;
   coins;

   coinPairValue;
   startCoinX = 550;
   startCoinY = 400;
   coinYPosition;
   symboleX = 20;
   symboleY = 10;

   layerStartOne = 0;
   layerStartTwo = 900;

   backgroundFolderPath = 'img/3_background/legacy/layers/';
   backgroundImgages = ['_water/d', '_fondo_2/d', '_fondo_1/d', '_floor/d', '_light/'];
   symboles = ['img/4_marcadores/green/100_copia_5.png', 'img/4_marcadores/green/100_copia_3.png', 'img/4_marcadores/green/100_copia_6.png'];

   constructor(pufferFish, jellyFish, backgroundObjects, symboles, coins, settings) {
      this.setLevelProperties(pufferFish, jellyFish, backgroundObjects, symboles, coins, settings);
      for (let index = 1; index <= this.levelWidth; index++) {
         let numb = 5;
         this.createBackgroundPair(index, numb);
      }
      this.createStatusBar();
   }

   setLevelProperties(pufferFish, jellyFish, backgroundObjects, symboles, coins, settings) {
      this.setLevelObjects(pufferFish, jellyFish, backgroundObjects, symboles, coins);
      this.setLevelSettings(settings);
   }

   setLevelObjects(pufferFish, jellyFish, backgroundObjects, symboles, coins) {
      this.pufferFish = pufferFish;
      this.jellyfish = jellyFish;
      this.coins = coins;
      this.backgroundObjects = backgroundObjects;
      this.statusObject = symboles;
   }

   setLevelSettings(settings) {
      this.bubbleDamage = settings.bubbleDamage;
      this.levelWidth = settings.levelWidth;
      this.coinPairValue = settings.coinPairValue;
      this.coinYPosition = settings.coinYPosition;
      this.pufferFishPerLevelPart = settings.pufferFishPerLevelPart;
      this.jellyFishPerLevelPart = settings.jellyFishPerLevelPart;s
      this.enemyDamage = settings.enemyDamage;
   }

   createBackgroundPart(numb, layer, layerStart, otherDirection) {
      for (let i = 0; i < 5; i++) {
         let path = this.backgroundFolderPath + numb + this.backgroundImgages[i] + layer + '.png';
         this.backgroundObjects.push(new BackgroundObject(path, layerStart, otherDirection));
         numb--;
      }
   }

   createBackgroundPair(index, numb) {
      let otherDirection = index % 2 === 0;
      let layer = otherDirection ? 2 : 1;

      this.createBackgroundPart(numb, layer, this.layerStartOne, otherDirection);
      this.setEnemies(this.pufferFishPerLevelPart, this.jellyFishPerLevelPart, this.layerStartOne, 50);
      this.startCoinX += 400;
      this.setCoinPair();

      layer = otherDirection ? 1 : 2;
      this.createBackgroundPart(numb, layer, this.layerStartTwo, otherDirection);
      this.setEnemies(this.pufferFishPerLevelPart, this.jellyFishPerLevelPart, this.layerStartOne, 50);
      this.startCoinX += 400;
      this.setCoinPair();

      this.layerStartOne += 1800;
      this.layerStartTwo += 1800;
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
         // if (i == 2) this.startCoinX +=20;
         this.startCoinX += 50;
      }
      this.startCoinY = 400;
   }
}
