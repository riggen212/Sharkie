/**
 * @file Creates the audio objects for background music and game sound effects.
 */

const BACKGROUND_SOUND = new Audio('audio/backgroundSound.wav');
const GAME_OVER_SOUND = new Audio('audio/gameOverSound.wav');
const VICTORY_SOUND = new Audio('audio/victorySound.wav');

//Charakter sounds
const BUBBLE_ATTACK_SOUND = new Audio('audio/bubbleAttackSound.wav');
const POISON_ATTACK_SOUND = new Audio('audio/poisonAttackSound.wav');
const SLAP_ATTACK_SOUND = new Audio('audio/slapAttackSound.wav');
const CHARACTER_DAMAGE_SOUND = new Audio('audio/characterDamageSound.wav');
const COLLECT_COIN_SOUND = new Audio('audio/collectCoinSound.wav');
const COLLECT_POISON_SOUND = new Audio('audio/collectPoisonSound.wav');
const SNORE_SOUND = new Audio('audio/longIdleSnoreSound.wav');

//Enemy sounds
const PUFFER_INFLATE_SOUND = new Audio('audio/pufferInflateSound.wav');
const JELLY_STING_SOUND = new Audio('audio/jellyStingSound.wav');
const ENEMY_DAMAGE_SOUND = new Audio('audio/enemyDamageSound.wav');
const ENEMY_MOVES_UP_SOUND = new Audio('audio/enemyMovesUpSound.wav');
const BOSS_INTRO_SOUND = new Audio('audio/bossIntroSound.wav');
const BOSS_ATTACK_SOUND = new Audio('audio/bossAttackSound.wav');

const GAME_SOUNDS = [
   BACKGROUND_SOUND,
   GAME_OVER_SOUND,
   VICTORY_SOUND,
   BUBBLE_ATTACK_SOUND,
   POISON_ATTACK_SOUND,
   SLAP_ATTACK_SOUND,
   CHARACTER_DAMAGE_SOUND,
   COLLECT_COIN_SOUND,
   COLLECT_POISON_SOUND,
   SNORE_SOUND,
   PUFFER_INFLATE_SOUND,
   JELLY_STING_SOUND,
   ENEMY_DAMAGE_SOUND,
   ENEMY_MOVES_UP_SOUND,
   BOSS_INTRO_SOUND,
   BOSS_ATTACK_SOUND,
];

/**
 * Plays a sound when the browser allows it.
 * @param {HTMLAudioElement} sound - The sound to play.
 */
function playGameSound(sound) {
   sound.play().catch((error) => {
      if (error.name !== 'NotAllowedError' && error.name !== 'AbortError') throw error;
   });
}

/** Stops all game sounds and rewinds them for the next round. */
function stopGameSounds() {
   GAME_SOUNDS.forEach((sound) => {
      sound.pause();
      sound.currentTime = 0;
   });
}
