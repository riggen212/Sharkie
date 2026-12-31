let canvas;
let world;
let keyboard = new Keyboard();
let win = false;
let lose = false;
let muteStatus = localStorage.getItem('mute') === 'true';

const START_IMAGES = ['img/botones/start/frame1.png', 'img/botones/start/frame2.png', 'img/botones/start/frame3.png', 'img/botones/start/frame4.png'];
const WINNER_IMAGES = ['img/botones/titles/youWin/win1.png', 'img/botones/titles/youWin/win2.png', 'img/botones/titles/youWin/win3.png', 'img/botones/titles/youWin/win4.png', 'img/botones/titles/youWin/win5.png'];

const TRY_AGAIN_IMAGES = ['img/botones/tryAgain/recurso1.png', 'img/botones/tryAgain/recurso2.png', 'img/botones/tryAgain/recurso3.png', 'img/botones/tryAgain/recurso4.png'];

const GAME_OVER_IMAGES = ['img/botones/titles/gameOver/recurso1.png', 'img/botones/titles/gameOver/recurso2.png', 'img/botones/titles/gameOver/recurso3.png', 'img/botones/titles/gameOver/recurso4.png', 'img/botones/titles/gameOver/recurso5.png'];

let imageRef = document.getElementById('animationPicture');
const buttonStartGame = document.getElementById('startGame');
const buttonShowInstructions = document.getElementById('showInstructions');
const dialogInstructions = document.getElementById('gameInstructions');
const landingSection = document.getElementById('landing');
const gameSection = document.getElementById('game');
const endScreen = document.getElementById('endScreen');
const endScreenActions = document.getElementById('endScreenActions');
const buttonBackToMenu = document.getElementById('backToMenu');
const buttonLeaveGame = document.getElementById('leaveGame');
const buttonTryAgain = document.getElementById('tryAgain');
const buttonMuteMusic = document.getElementById('muteMusic');
const buttonMuteImage = document.getElementById('buttonMuteImage');

/** Opens the game instructions. */
buttonShowInstructions.addEventListener('click', () => {
   dialogInstructions.showModal();
});

/** Starts the menu animation and disables its buttons during the transition. */
buttonStartGame.addEventListener('click', () => {
   if (BACKGROUND_SOUND.paused === true) playBackgroundMusic();
   buttonStartGame.disabled = true;
   buttonShowInstructions.disabled = true;
   playStartAnimation();
});

/** Returns to the main menu from the result screen. */
buttonBackToMenu.addEventListener('click', returnToMenu);

/** Ends the current round and returns to the main menu. */
buttonLeaveGame.addEventListener('click', returnToMenu);

/** Stops the current round and opens the main menu. */
function returnToMenu() {
   if (world) stopRound();
   showLandingScreen();
}

/** Restores the main menu, its buttons, and the starting image. */
function showLandingScreen() {
   gameSection.classList.add('isHidden');
   endScreen.classList.add('isHidden');
   endScreenActions.classList.add('isHidden');
   landingSection.classList.remove('isHidden');
   buttonStartGame.disabled = false;
   buttonShowInstructions.disabled = false;
   buttonBackToMenu.disabled = true;
   imageRef = document.getElementById('animationPicture');
   imageRef.src = './img/landing/landingSharkie.png';
   buttonStartGame.focus();
}

/** Disables the result buttons and starts the retry animation. */
buttonTryAgain.addEventListener('click', () => {
   buttonTryAgain.disabled = true;
   buttonBackToMenu.disabled = true;
   playTryAgainAnimation();
});

/** Toggles sound and saves the choice for the next visit. */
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

/** Plays the retry animation before starting a fresh game. */
function playTryAgainAnimation() {
   const image = document.getElementById('endImage');
   playGameTransition(image, TRY_AGAIN_IMAGES, switchFromEndScreenToGame);
}

/**
 * Hides the result screen and its buttons, then shows the game.
 */
function switchFromEndScreenToGame() {
   endScreen.classList.toggle('isHidden');
   gameSection.classList.toggle('isHidden');
   endScreenActions.classList.toggle('isHidden');
}

/** Plays the start animation before opening the game. */
function playStartAnimation() {
   playGameTransition(imageRef, START_IMAGES, switchFromLandingScreenToGame);
}

/**
 * Shows the transition frames, opens the game screen, and starts a fresh game.
 * @param {HTMLImageElement} image - The element that shows the frames.
 * @param {string[]} frames - The image paths in the order they are shown.
 * @param {Function} showGameSection - The function that switches to the game screen.
 */
function playGameTransition(image, frames, showGameSection) {
   let index = 0;
   const interval = setInterval(() => {
      if (index < frames.length) {
         image.src = frames[index];
         index++;
      }
      if (index >= frames.length) {
         clearInterval(interval);
         showGameSection();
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
   if (win || lose) stopGameplayTimers(lose);
   if (lose) stopAllEndBossAnimations();
}

/** Stops drawing, timers, sounds, and input before discarding the current round. */
function stopRound() {
   cancelAnimationFrame(world.drawFrameId);
   stopGameplayTimers(false);
   stopAllEndBossAnimations();
   stopDeathTimers();
   stopGameSounds();
   resetTouchControls();
   keyboard = new Keyboard();
   world = null;
}

/**
 * Stops movement, collision checks, and regular enemy animations.
 * @param {boolean} keepDeathAnimation - Whether Sharkie should finish his death animation.
 */
function stopGameplayTimers(keepDeathAnimation) {
   stopAllImageAnimations();
   stopAllMovementAnimations();
   stopAllCharacterIntervals(keepDeathAnimation);
   stopAllWorldIntervals();
}

/** Stops the pending loss screen and the timers that move defeated enemies upward. */
function stopDeathTimers() {
   clearTimeout(world.character.deathResultTimeoutId);
   const { pufferFish, jellyfish, endBoss } = world.currentLevel;
   [...pufferFish, ...jellyfish, ...endBoss].forEach((enemy) => clearInterval(enemy.deathAscentIntervalId));
}

/**
 * Stops Sharkie’s movement, idle, and gravity timers.
 * @param {boolean} keepDeathAnimation - Whether Sharkie should finish his death animation.
 */
function stopAllCharacterIntervals(keepDeathAnimation) {
   if (!keepDeathAnimation) clearInterval(world.character.animationIntervalId);

   clearInterval(world.character.idleIntervalId);
   clearInterval(world.character.movementIntervalId);
   clearInterval(world.character.gravityIntervalId);
}

/**
 * Stops the timers that animate pufferfish and jellyfish.
 * The list callback stops one pufferfish animation timer.
 * The list callback stops one jellyfish animation timer.
 */
function stopAllImageAnimations() {
   world.currentLevel.pufferFish.forEach((puffer) => clearInterval(puffer.animationIntervalId));
   world.currentLevel.jellyfish.forEach((jellys) => clearInterval(jellys.animationIntervalId));
}

/**
 * Stops movement timers for enemies and bubbles, including the boss entrance.
 */
function stopAllMovementAnimations() {
   world.currentLevel.pufferFish.forEach((puffers) => clearInterval(puffers.movementIntervalId));
   world.currentLevel.jellyfish.forEach((jellys) => clearInterval(jellys.movementIntervalId));
   world.bubbleAttack.forEach((bubbleAttacks) => clearInterval(bubbleAttacks.movementIntervalId));
   world.poisonAttack.forEach((poisonAttacks) => clearInterval(poisonAttacks.movementIntervalId));
   world.currentLevel.endBoss.forEach((endBoss) => {
      clearInterval(endBoss.movementIntervalId);
      clearInterval(endBoss.introIntervalId);
   });
}

/**
 * Stops the animation timer for each boss in the level.
 * The list callback stops one boss animation timer.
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

/** Stops drawing the game and shows the result screen for a win or a loss. */
function showEndScreen() {
   if (!world || gameSection.classList.contains('isHidden')) return;
   cancelAnimationFrame(world.drawFrameId);
   if (win) showGameResult('win', WINNER_IMAGES, VICTORY_SOUND);
   else if (lose) showGameResult('lose', GAME_OVER_IMAGES, GAME_OVER_SOUND);
}

/**
 * Opens the result screen and plays its animation and sound.
 * @param {string} result - The round result, either win or lose.
 * @param {string[]} images - The frames for the result animation.
 * @param {HTMLAudioElement} sound - The sound for the round result.
 */
function showGameResult(result, images, sound) {
   gameSection.classList.toggle('isHidden');
   endScreen.classList.toggle('isHidden');
   endScreen.dataset.result = result;
   playEndAnimation(images, sound);
}

/**
 * Plays the result sound and starts the matching animation.
 * @param {string[]} imageArray - The image paths in the order they are shown.
 * @param {HTMLAudioElement} sound - The sound to play when the animation starts.
 */
function playEndAnimation(imageArray, sound) {
   const imageRef = document.getElementById('endImage');
   playGameSound(sound);
   startEndAnimationTimer(imageRef, imageArray);
}

/**
 * Shows the first result frame immediately. The timer callback advances the
 * animation every 500 milliseconds and reveals the buttons after the last frame.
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
 * The timer callback shows the result screen buttons after the delay.
 */
function showEndActionsAfterDelay() {
   setTimeout(() => {
      endScreenActions.classList.toggle('isHidden');
   }, 300);
}

/**
 * Starts looping the background music at 30 percent volume.
 */
function playBackgroundMusic() {
   BACKGROUND_SOUND.loop = true;
   BACKGROUND_SOUND.volume = 0.3;
   playGameSound(BACKGROUND_SOUND);
}

/**
 * Switches between muted and unmuted and applies the new setting to all game audio.
 */
function toggleAllSounds() {
   muteStatus = !muteStatus;
   applyMuteStatus();
}

/** Shows the icon for the current mute setting. */
function updateMuteIcon() {
   if (muteStatus) buttonMuteImage.src = './img/botones/soundOff.png';
   else buttonMuteImage.src = './img/botones/soundOn.png';
}

/** Applies the mute setting to all game sounds and updates the icon. */
function applyMuteStatus() {
   GAME_SOUNDS.forEach((sound) => sound.muted = muteStatus);
   updateMuteIcon();
}

applyMuteStatus();
playBackgroundMusic();
