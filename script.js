let canvas;
let world;
let keyboard = new Keyboard();
let win = false;
let lose = false;
let muteStatus = localStorage.getItem('mute') === 'true';

const START_IMAGES = ['img/6_botones/Start/1.png', 'img/6_botones/Start/2.png', 'img/6_botones/Start/3.png', 'img/6_botones/Start/4.png'];
const WINNER_IMAGES = ['img/6_botones/Tittles/You win/win1.png', 'img/6_botones/Tittles/You win/win2.png', 'img/6_botones/Tittles/You win/win3.png', 'img/6_botones/Tittles/You win/win4.png', 'img/6_botones/Tittles/You win/win5.png'];

const TRY_AGAIN_IMAGES = ['img/6_botones/Try again/recurso1.png', 'img/6_botones/Try again/recurso2.png', 'img/6_botones/Try again/recurso3.png', 'img/6_botones/Try again/recurso4.png'];

const GAME_OVER_IMAGES = ['img/6_botones/Tittles/Game Over/recurso1.png', 'img/6_botones/Tittles/Game Over/recurso2.png', 'img/6_botones/Tittles/Game Over/recurso3.png', 'img/6_botones/Tittles/Game Over/recurso4.png', 'img/6_botones/Tittles/Game Over/recurso5.png'];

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
const buttonMuteMusic = document.getElementById('muteMusic');
const buttonMuteImage = document.getElementById('buttonMuteImage');

buttonShowInstructions.addEventListener('click', () => {
   dialogInstructions.showModal();
});

buttonStartGame.addEventListener('click', () => {
   if (BACKGROUND_SOUND.paused === true) playBackgroundMusic();
   buttonStartGame.disabled = true;
   buttonShowInstructions.disabled = true;
   playStartAnimation();
});

buttonBackToMenu.addEventListener('click', () => {
   buttonStartGame.disabled = false;
   buttonShowInstructions.disabled = false;
   buttonBackToMenu.disabled = true;
   endScreen.classList.toggle('isHidden');
   landingSection.classList.toggle('isHidden');
   endScreenActions.classList.toggle('isHidden');
   imageRef = document.getElementById('animationPicture');
   imageRef.src = './img/0_landing/landingSharkie.png';
});

buttonTryAgain.addEventListener('click', () => {
   buttonTryAgain.disabled = true;
   buttonBackToMenu.disabled = true;
   playTryAgainAnimation();
});

buttonMuteMusic.addEventListener('click', () => {
   toggleAllSounds();
   if (BACKGROUND_SOUND.paused === true) playBackgroundMusic();
   localStorage.setItem('mute', muteStatus);
});

function initGame() {
   playStartAnimation();
}

function playTryAgainAnimation() {
   let index = 0;
   const interval = setInterval(() => {
      if (index < TRY_AGAIN_IMAGES.length) {
         showTryAgainFrame(index);
         index++;
      }
      if (index >= TRY_AGAIN_IMAGES.length) {
         clearInterval(interval);
         switchFromEndScreenToGame();
         startGame();
      }
   }, 700);
}

function showTryAgainFrame(index) {
   const image = document.getElementById('endImage');
   image.src = TRY_AGAIN_IMAGES[index];
}

function switchFromEndScreenToGame() {
   endScreen.classList.toggle('isHidden');
   gameSection.classList.toggle('isHidden');
   endScreenActions.classList.toggle('isHidden');
}

function playStartAnimation() {
   let index = 0;
   const interval = setInterval(() => {
      if (index < START_IMAGES.length) {
         showStartFrame(index);
         index++;
      }
      if (index >= START_IMAGES.length) {
         clearInterval(interval);
         switchFromLandingScreenToGame();
         startGame();
      }
   }, 700);
}

function switchFromLandingScreenToGame() {
   landingSection.classList.toggle('isHidden');
   gameSection.classList.toggle('isHidden');
}

function showStartFrame(index) {
   imageRef.src = START_IMAGES[index];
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

function stopAllIntervals(win, lose) {
   if (win || lose) {
      stopAllImageAnimations();
      stopAllMovementAnimations();
      stopAllCharacterIntervals(lose);
      stopAllWorldIntervals();
   }
   if (lose) stopAllEndBossAnimations();
}

function stopAllCharacterIntervals(lose) {
   if (!lose) clearInterval(world.character.animationIntervalId);

   clearInterval(world.character.idleIntervalId);
   clearInterval(world.character.movementIntervalId);
   clearInterval(world.character.gravityIntervalId);
}

function stopAllImageAnimations() {
   world.currentLevel.pufferFish.forEach((puffer) => clearInterval(puffer.animationIntervalId));
   world.currentLevel.jellyfish.forEach((jellys) => clearInterval(jellys.animationIntervalId));
}

function stopAllMovementAnimations() {
   world.currentLevel.pufferFish.forEach((puffers) => clearInterval(puffers.movementIntervalId));
   world.currentLevel.jellyfish.forEach((jellys) => clearInterval(jellys.movementIntervalId));
   world.bubbleAttack.forEach((bubbleAttacks) => clearInterval(bubbleAttacks.movementIntervalId));
   world.poisonAttack.forEach((poisonAttacks) => clearInterval(poisonAttacks.movementIntervalId));
}

function stopAllEndBossAnimations() {
   world.currentLevel.endBoss.forEach((endBoss) => clearInterval(endBoss.animationIntervalId));
}

function stopAllWorldIntervals() {
   clearInterval(world.collisionIntervalId);
   clearInterval(world.bossAppearanceIntervalId);
   clearInterval(world.outsideLevelIntervalId);
}

function showEndScreen() {
   cancelAnimationFrame(world.drawFrameId);
   if (win) showWinnerScreen();
   if (lose) showLoserScreen();
}

function showWinnerScreen() {
   gameSection.classList.toggle('isHidden');
   endScreen.classList.toggle('isHidden');
   endScreen.dataset.result = 'win';

   playEndAnimation(WINNER_IMAGES, VICTORY_SOUND);
}

function showLoserScreen() {
   gameSection.classList.toggle('isHidden');
   endScreen.classList.toggle('isHidden');
   endScreen.dataset.result = 'lose';

   playEndAnimation(GAME_OVER_IMAGES, GAME_OVER_SOUND);
}

function playEndAnimation(imageArray, sound) {
   const imageRef = document.getElementById('endImage');
   sound.play();
   startEndAnimationTimer(imageRef, imageArray);
}

function startEndAnimationTimer(imageRef, imageArray) {
   let index = 0;
   imageRef.src = imageArray[index];
   const interval = setInterval(() => {
      index++;
      if (index < imageArray.length) {
         imageRef.src = imageArray[index];
      }
      if (index >= imageArray.length) {
         clearInterval(interval);
         showEndActionsAfterDelay();
      }
   }, 500);
}

function showEndActionsAfterDelay() {
   setTimeout(() => {
      endScreenActions.classList.toggle('isHidden');
   }, 300);
}

function playBackgroundMusic() {
   BACKGROUND_SOUND.loop = true;
   BACKGROUND_SOUND.volume = 0.3;
   BACKGROUND_SOUND.play().catch((error) => {
      if (error.name !== 'NotAllowedError') throw error;
   });
}

function toggleAllSounds() {
   muteStatus = !muteStatus;
   applyMuteStatus();
}

function toggleBackgroundMusic() {
   if (muteStatus) {
      BACKGROUND_SOUND.muted = muteStatus;
      buttonMuteImage.src = './img/6_botones/soundOff.png';
   } else {
      BACKGROUND_SOUND.muted = muteStatus;
      buttonMuteImage.src = './img/6_botones/soundOn.png';
   }
}

function toggleAllCharacterSounds() {
   BUBBLE_ATTACK_SOUND.muted = muteStatus;
   POISON_ATTACK_SOUND.muted = muteStatus;
   SLAP_ATTACK_SOUND.muted = muteStatus;
   CHARACTER_DAMAGE_SOUND.muted = muteStatus;
   COLLECT_COIN_SOUND.muted = muteStatus;
   COLLECT_POISON_SOUND.muted = muteStatus;
   SNORE_SOUND.muted = muteStatus;
}

function toggleEnemySounds() {
   PUFFER_INFLATE_SOUND.muted = muteStatus;
   JELLY_STING_SOUND.muted = muteStatus;
   ENEMY_DAMAGE_SOUND.muted = muteStatus;
   ENEMY_MOVES_UP_SOUND.muted = muteStatus;
   BOSS_INTRO_SOUND.muted = muteStatus;
   BOSS_ATTACK_SOUND.muted = muteStatus;
}

function toggleEndScreenSounds() {
   GAME_OVER_SOUND.muted = muteStatus;
   VICTORY_SOUND.muted = muteStatus;
}

function applyMuteStatus() {
   toggleBackgroundMusic();
   toggleAllCharacterSounds();
   toggleEnemySounds();
   toggleEndScreenSounds();
}

applyMuteStatus();
playBackgroundMusic();
