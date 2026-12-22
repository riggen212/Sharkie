const SETTINGS = {
   levelWidth: 3,
   enemyDamage: 5,
   bubbleDamage: 50,
   poisonBubbleDamage: 100,
   coinPairValue: 6,
   pufferFishPerLevelPart: 2,
   jellyFishPerLevelPart: 1,
   coinYPosition: [0, -40, -75, -80, -40, 5],
   poisonDamage: 100,
   poisonBottlePerLevelPair: 2,
   bossTriggerX: 200,
};

const levelOne = new Level(
   [
      //empty Array for Puffer fish
   ],
   [
      //empty Array for JELLY fish
   ],
   [
      //empty Array for BackgroundObjects
   ],
   [
      //empty Array for Statusbar
   ],
   [
      //empty Array for Coins
   ],
   [
      //empty Array for PoisenBottle
   ],
   [
      //empty Array for Boss
   ],
   SETTINGS,
);
