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

// Opens the game instructions.
buttonShowInstructions.addEventListener('click', () => {
   dialogInstructions.showModal();
});

// Starts the menu animation and disables its buttons during the transition.
buttonStartGame.addEventListener('click', () => {
   if (BACKGROUND_SOUND.paused === true) playBackgroundMusic();
   buttonStartGame.disabled = true;
   buttonShowInstructions.disabled = true;
   playStartAnimation();
});

// Returns to the main menu and restores its starting image.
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

// Disables the result buttons and starts the retry animation.
buttonTryAgain.addEventListener('click', () => {
   buttonTryAgain.disabled = true;
   buttonBackToMenu.disabled = true;
   playTryAgainAnimation();
});

// Toggles sound and saves the choice for the next visit.
buttonMuteMusic.addEventListener('click', () => {
   toggleAllSounds();
   if (BACKGROUND_SOUND.paused === true) playBackgroundMusic();
   localStorage.setItem('mute', muteStatus);
});

/**
 * Starts the animation that leads from the main menu into the game.
 */
function initGame() {
   playStartAnimation();
}

/**
 * Plays the retry animation, then starts a new game.
 */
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

/**
 * Shows one frame of the retry animation on the result screen.
 * @param {number} index - The frame position, starting at zero.
 */
function showTryAgainFrame(index) {
   const image = document.getElementById('endImage');
   image.src = TRY_AGAIN_IMAGES[index];
}

/**
 * Hides the result screen and its buttons, then shows the game.
 */
function switchFromEndScreenToGame() {
   endScreen.classList.toggle('isHidden');
   gameSection.classList.toggle('isHidden');
   endScreenActions.classList.toggle('isHidden');
}

/**
 * Plays the start animation, then opens and starts the game.
 */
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

/**
 * Hides the main menu and shows the game screen.
 */
function switchFromLandingScreenToGame() {
   landingSection.classList.toggle('isHidden');
   gameSection.classList.toggle('isHidden');
}

/**
 * Shows one frame of the start animation on the main menu.
 * @param {number} index - The frame position, starting at zero.
 */
function showStartFrame(index) {
   imageRef.src = START_IMAGES[index];
}

/**
 * Creates a fresh game world, resets the result, and enables the result screen buttons.
 */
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

/**
 * Stops gameplay timers when the game ends, leaving the final animation running.
 * @param {boolean} win - Whether the player defeated the boss.
 * @param {boolean} lose - Whether the player lost the game.
 */
function stopAllIntervals(win, lose) {
   if (win || lose) {
      stopAllImageAnimations();
      stopAllMovementAnimations();
      stopAllCharacterIntervals(lose);
      stopAllWorldIntervals();
   }
   if (lose) stopAllEndBossAnimations();
}

/**
 * Stops Sharkie’s movement, idle, and gravity timers. Keeps the animation running after a loss so the death animation can finish.
 * @param {boolean} lose - Whether the player lost the game.
 */
function stopAllCharacterIntervals(lose) {
   if (!lose) clearInterval(world.character.animationIntervalId);

   clearInterval(world.character.idleIntervalId);
   clearInterval(world.character.movementIntervalId);
   clearInterval(world.character.gravityIntervalId);
}

/**
 * Stops the timers that animate pufferfish and jellyfish.
 */
function stopAllImageAnimations() {
   world.currentLevel.pufferFish.forEach((puffer) => clearInterval(puffer.animationIntervalId));
   world.currentLevel.jellyfish.forEach((jellys) => clearInterval(jellys.animationIntervalId));
}

/**
 * Stops movement timers for pufferfish, jellyfish, and both kinds of bubbles.
 */
function stopAllMovementAnimations() {
   world.currentLevel.pufferFish.forEach((puffers) => clearInterval(puffers.movementIntervalId));
   world.currentLevel.jellyfish.forEach((jellys) => clearInterval(jellys.movementIntervalId));
   world.bubbleAttack.forEach((bubbleAttacks) => clearInterval(bubbleAttacks.movementIntervalId));
   world.poisonAttack.forEach((poisonAttacks) => clearInterval(poisonAttacks.movementIntervalId));
}

/**
 * Stops the animation timer for each boss in the level.
 */
function stopAllEndBossAnimations() {
   world.currentLevel.endBoss.forEach((endBoss) => clearInterval(endBoss.animationIntervalId));
}

/**
 * Stops the timers for collisions, boss appearance, and objects leaving the level.
 */
function stopAllWorldIntervals() {
   clearInterval(world.collisionIntervalId);
   clearInterval(world.bossAppearanceIntervalId);
   clearInterval(world.outsideLevelIntervalId);
}

/**
 * Stops drawing the game and shows the result screen for a win or a loss.
 */
function showEndScreen() {
   cancelAnimationFrame(world.drawFrameId);
   if (win) showWinnerScreen();
   if (lose) showLoserScreen();
}

/**
 * Shows the victory screen and plays its animation and sound.
 */
function showWinnerScreen() {
   gameSection.classList.toggle('isHidden');
   endScreen.classList.toggle('isHidden');
   endScreen.dataset.result = 'win';

   playEndAnimation(WINNER_IMAGES, VICTORY_SOUND);
}

/**
 * Shows the game-over screen and plays its animation and sound.
 */
function showLoserScreen() {
   gameSection.classList.toggle('isHidden');
   endScreen.classList.toggle('isHidden');
   endScreen.dataset.result = 'lose';

   playEndAnimation(GAME_OVER_IMAGES, GAME_OVER_SOUND);
}

/**
 * Plays the result sound and starts the matching animation.
 * @param {string[]} imageArray - The image paths in the order they are shown.
 * @param {HTMLAudioElement} sound - The sound to play when the animation starts.
 */
function playEndAnimation(imageArray, sound) {
   const imageRef = document.getElementById('endImage');
   sound.play();
   startEndAnimationTimer(imageRef, imageArray);
}

/**
 * Shows the first result frame immediately, then advances the animation every 500 milliseconds.
 * @param {HTMLImageElement} imageRef - The image element that displays the frames.
 * @param {string[]} imageArray - The image paths in the order they are shown.
 */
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

/**
 * Shows the result screen buttons after a short delay.
 */
function showEndActionsAfterDelay() {
   setTimeout(() => {
      endScreenActions.classList.toggle('isHidden');
   }, 300);
}

/**
 * Starts looping the background music at 30 percent volume if the browser allows playback.
 */
function playBackgroundMusic() {
   BACKGROUND_SOUND.loop = true;
   BACKGROUND_SOUND.volume = 0.3;
   BACKGROUND_SOUND.play().catch((error) => {
      if (error.name !== 'NotAllowedError') throw error;
   });
}

/**
 * Switches between muted and unmuted and applies the new setting to all game audio.
 */
function toggleAllSounds() {
   muteStatus = !muteStatus;
   applyMuteStatus();
}

/**
 * Applies the mute setting to the background music and updates the sound icon.
 */
function toggleBackgroundMusic() {
   if (muteStatus) {
      BACKGROUND_SOUND.muted = muteStatus;
      buttonMuteImage.src = './img/6_botones/soundOff.png';
   } else {
      BACKGROUND_SOUND.muted = muteStatus;
      buttonMuteImage.src = './img/6_botones/soundOn.png';
   }
}

/**
 * Applies the mute setting to Sharkie’s sounds and item collection sounds.
 */
function toggleAllCharacterSounds() {
   BUBBLE_ATTACK_SOUND.muted = muteStatus;
   POISON_ATTACK_SOUND.muted = muteStatus;
   SLAP_ATTACK_SOUND.muted = muteStatus;
   CHARACTER_DAMAGE_SOUND.muted = muteStatus;
   COLLECT_COIN_SOUND.muted = muteStatus;
   COLLECT_POISON_SOUND.muted = muteStatus;
   SNORE_SOUND.muted = muteStatus;
}

/**
 * Applies the mute setting to the enemy and boss sounds.
 */
function toggleEnemySounds() {
   PUFFER_INFLATE_SOUND.muted = muteStatus;
   JELLY_STING_SOUND.muted = muteStatus;
   ENEMY_DAMAGE_SOUND.muted = muteStatus;
   ENEMY_MOVES_UP_SOUND.muted = muteStatus;
   BOSS_INTRO_SOUND.muted = muteStatus;
   BOSS_ATTACK_SOUND.muted = muteStatus;
}

/**
 * Applies the mute setting to the victory and game-over sounds.
 */
function toggleEndScreenSounds() {
   GAME_OVER_SOUND.muted = muteStatus;
   VICTORY_SOUND.muted = muteStatus;
}

/**
 * Applies the current mute setting to all sound groups.
 */
function applyMuteStatus() {
   toggleBackgroundMusic();
   toggleAllCharacterSounds();
   toggleEnemySounds();
   toggleEndScreenSounds();
}

applyMuteStatus();
playBackgroundMusic();
