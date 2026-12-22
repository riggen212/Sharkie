let canvas;
let world;
let keyboard = new Keyboard();
let win = false;
let lose = false;

function init() {
   canvas = document.getElementById('gameCanvas');
   world = new World(canvas, keyboard);
}

function stopAllIntervalls(win, lose) {
   if (win || lose) {
      stopAllImageAnimations();
      stopAllMovementAnimations();
      stopAllCharacterIntervalls(lose);
      stopAllWorldIntervalls();
   }
   if (lose) stopAllEndbossAnimations();
}

function stopAllCharacterIntervalls(lose) {
   if (!lose) {
      clearInterval(world.character.PLAYED_ANIMATION);
   }
   clearInterval(world.character.IDLE_TIMER_INTERVAL);
   clearInterval(world.character.MOVEMENT_INTERVAL);
   clearInterval(world.character.GRAVITY_INTERVAL);
}

function stopAllImageAnimations() {
   world.currentLevel.pufferFish.forEach((puffer) => clearInterval(puffer.PLAYED_ANIMATION));
   world.currentLevel.jellyfish.forEach((jellys) => clearInterval(jellys.PLAYED_ANIMATION));
}

function stopAllMovementAnimations() {
   world.currentLevel.pufferFish.forEach((puffers) => clearInterval(puffers.MOVEMENT_INTERVAL));
   world.currentLevel.jellyfish.forEach((jellys) => clearInterval(jellys.MOVEMENT_INTERVAL));
   world.bubbleAttack.forEach((bubbleAttacks) => clearInterval(bubbleAttacks.MOVEMENT_INTERVAL));
   world.poisonAttack.forEach((poisonAttacks) => clearInterval(poisonAttacks.MOVEMENT_INTERVAL));
}

function stopAllEndbossAnimations() {
   world.currentLevel.endBoss.forEach((endBoss) => clearInterval(endBoss.PLAYED_ANIMATION));
}

function stopAllWorldIntervalls() {
   clearInterval(world.COLLISION_INTERVAL);
   clearInterval(world.BOSS_APEARANCE_INTERVAL);
   clearInterval(world.OUTSIDE_LEVEL_INTERVAL);
}
