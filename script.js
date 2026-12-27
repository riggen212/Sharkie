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

const TRY_AGAIN_IMAGES = [
   'img/6_botones/Try again/recurso1.png',
   'img/6_botones/Try again/recurso2.png',
   'img/6_botones/Try again/recurso3.png',
   'img/6_botones/Try again/recurso4.png'
]

const GAME_OVER_IMAGES = [
   'img/6_botones/Tittles/Game Over/recurso1.png',
   'img/6_botones/Tittles/Game Over/recurso2.png',
   'img/6_botones/Tittles/Game Over/recurso3.png',
   'img/6_botones/Tittles/Game Over/recurso4.png',
   'img/6_botones/Tittles/Game Over/recurso5.png'
]

let imageRef = document.getElementById('animationPicture');
const buttonStartGame = document.getElementById('startGame');
const buttonShowInstructions = document.getElementById('showInstructions');
const dialogInstructions = document.getElementById('gameInstructions');
const landingSection = document.getElementById('landing');
const gameSection = document.getElementById('game');
const endScreen = document.getElementById('endScreen');
const endScreenActions = document.getElementById('endScreenActions');
const buttonBackToMenu = document.getElementById('backToMenu');
const buttonTryAgain = document.getElementById('tryAgain');
const buttenContainer = document.getElementById('endScreenActions');

buttonShowInstructions.addEventListener('click', () => {
   dialogInstructions.showModal();
});

buttonStartGame.addEventListener('click', () => {
   playStartAnimation();
});

buttonBackToMenu.addEventListener('click', () => {
   buttonBackToMenu.disabled = true;
   endScreen.classList.toggle('isHidden');
   landingSection.classList.toggle('isHidden');
   endScreenActions.classList.toggle('isHidden');
   imageRef = document.getElementById('animationPicture');
   imageRef.src = './img/0_landing/landingSharkie.png';
})

buttonTryAgain.addEventListener('click', () => {
   buttonTryAgain.disabled = true;
   buttonBackToMenu.disabled = true;
   playTryAgainAnimation();
})

function initGame() {
   playStartAnimation();
}

function playTryAgainAnimation() {
   const image = document.getElementById('endImage');
   let index = 0;
   const interval = setInterval(() => {
      if (index < TRY_AGAIN_IMAGES.length) {
         image.src = TRY_AGAIN_IMAGES[index];
         index++;
      }
      if (index >= TRY_AGAIN_IMAGES.length) {
         clearInterval(interval);
         endScreen.classList.toggle('isHidden');
         gameSection.classList.toggle('isHidden');
         buttenContainer.classList.toggle('isHidden');
         startGame();
      }
   }, 700);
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
   win = false;
   lose = false;
   endScreen.dataset.result = '';
   canvas = document.getElementById('gameCanvas');
   const GAME = newGame();
   world = new World(canvas, keyboard, GAME);
   buttonTryAgain.disabled = false;
   buttonBackToMenu.disabled = false;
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
   cancelAnimationFrame(world.drawFrameId);
   if (win) showWinnerScreen();
   if (lose) showLoserScreen();
}

function showWinnerScreen() {
   gameSection.classList.toggle('isHidden');
   endScreen.classList.toggle('isHidden');
   endScreen.dataset.result = 'win';

   playEndAnimation(WINNER_IMAGES);
}

function showLoserScreen() {
   gameSection.classList.toggle('isHidden');
   endScreen.classList.toggle('isHidden');
   endScreen.dataset.result = 'lose';

   playEndAnimation(GAME_OVER_IMAGES);
}

function playEndAnimation(imageArray) {
   const imageRef = document.getElementById('endImage');
   let index = 0;
   imageRef.src = imageArray[index]
   const interval = setInterval(() => {
      index++;
      if (index < imageArray.length) {
         imageRef.src = imageArray[index];  
      }
      if (index >= imageArray.length) {
         clearInterval(interval);
         setTimeout(() => {
            buttenContainer.classList.toggle('isHidden');
         }, 300)
      }
   }, 500);
}
