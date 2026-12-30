const SETTINGS = {
   levelWidth: 3,
   enemyDamage: 5,
   bubbleDamage: 50,
   poisonDamage: 100,
   slapDamage: 150,
   coinPairValue: 6,
   pufferFishPerLevelPart: 2,
   jellyfishPerLevelPart: 1,
   coinYPosition: [0, -40, -75, -80, -40, 5],
   poisonBottlePerLevelPair: 2,
   bossTriggerX: 4400,
};

/**
 * Creates a fresh level using the settings for level one.
 * @returns {Level} The new level instance.
 */
function newGame() {
   return new Level([], [], [], [], [], [], [], SETTINGS);
}
