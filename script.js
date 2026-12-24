let canvas;
let world;
let keyboard = new Keyboard();
let win = false;
let lose = false;

const START_IMAGES = ['img/6_botones/Start/1.png', 'img/6_botones/Start/2.png', 'img/6_botones/Start/3.png', 'img/6_botones/Start/4.png'];
const WINNER_IMAGES = [
   'img/6_botones/Tittles/You win/win1.png',
   'img/6_botones/Tittles/You win/win2.png',
   'img/6_botones/Tittles/You win/win3.png',
   'img/6_botones/Tittles/You win/win4.png',
   'img/6_botones/Tittles/You win/win5.png'
]

const imageRef = document.getElementById('animationPicture');
const buttonStartGame = document.getElementById('startGame');
const buttonShowInstructions = document.getElementById('showInstructions');
const dialogInstructions = document.getElementById('gameInstructions');
const landingSection = document.getElementById('landing');
const gameSection = document.getElementById('game');
const buttonBackToMenu = document.getElementById('backToMenu');
const winnerScreen = document.getElementById('winner');

buttonShowInstructions.addEventListener('click', () => {
   dialogInstructions.showModal();
});

buttonStartGame.addEventListener('click', () => {
   playStartAnimation();
});

buttonBackToMenu.addEventListener('click', () => {
   winnerScreen.classList.toggle('isHidden');
   landingSection.classList.toggle('isHidden');
   imageRef = document.getElementById('animationPicture');
   imageRef.src = './img/0_landing/landingSharkie.png';
})

function initGame() {
   playStartAnimation();
}

function playStartAnimation() {
   let index = 0;
   const interval = setInterval(() => {
      if (index < START_IMAGES.length) {
         imageRef.src = START_IMAGES[index];
         index++;
      }
      if (index >= START_IMAGES.length) {
         clearInterval(interval);
         landingSection.classList.toggle('isHidden');
         gameSection.classList.toggle('isHidden');
         startGame();
      }
   }, 700);
}

function startGame() {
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
   if (!lose) clearInterval(world.character.PLAYED_ANIMATION);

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

function showEndscreen() {
   if (win) showWinnerScreen();
   if (lose) showLoserScreen();
}

function showWinnerScreen() {

   gameSection.classList.toggle('isHidden');
   winnerScreen.classList.toggle('isHidden');

   playWinnerAnimation();
}

function playWinnerAnimation() {
   const imageRef = document.getElementById('winnerImage');
   const buttenContainer = document.getElementById('winnerActions');
   let index = 0;
   const interval = setInterval(() => {
      if (index < WINNER_IMAGES.length) {
         imageRef.src = WINNER_IMAGES[index];
         index++;
      }
      if (index >= WINNER_IMAGES.length) {
         clearInterval(interval);
         setTimeout(() => {
            buttenContainer.classList.toggle('isHidden');
         }, 300)
      }
   }, 700);
}

function showLoserScreen() {
   
}
