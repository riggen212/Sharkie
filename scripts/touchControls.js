const TOUCH_BUBBLE_ATTACK = document.getElementById('touchBubble');
const TOUCH_POISON_ATTACK = document.getElementById('touchPoison');
const TOUCH_SLAP_ATTACK = document.getElementById('touchSlap');
const TOUCH_JOYSTICK = document.getElementById('touchJoystick');
const TOUCH_KNOB = document.querySelector('.touch-joystick-knob');
const TOUCH_ACTIONS = document.querySelector('.touch-actions');
const JOYSTICK_POSITION = {
   centreX: null,
   centreY: null,
   touchX: null,
   touchY: null,
   moveX: null,
   moveY: null,
};

let activePointerId = null;
let maxGap = null;
let joystickPosition = null;

// Prevents the context menu from opening on the touch attack controls.
TOUCH_ACTIONS.addEventListener('contextmenu', (event)=> {
    event.preventDefault();
})

// Starts a regular bubble attack when the Bubble button is pressed.
TOUCH_BUBBLE_ATTACK.addEventListener('click', () => {
   world.character.bubbleAttacking = true;
});

// Starts a poison bubble attack when the Poison button is pressed and Sharkie has poison.
TOUCH_POISON_ATTACK.addEventListener('click', () => {
   if (world.character.poison > 0) world.character.poisonAttacking = true;
});

// Starts a tail slap when the Slap button is pressed.
TOUCH_SLAP_ATTACK.addEventListener('click', () => {
   world.character.slapAttacking = true;
});

// Tracks the first pointer to touch the joystick and stores the joystick centre.
TOUCH_JOYSTICK.addEventListener('pointerdown', (event) => {
   if (activePointerId === null) {
      activePointerId = event.pointerId;
      joystickPosition = TOUCH_JOYSTICK.getBoundingClientRect();
      getCentreOfJoystick(joystickPosition);
   }
});

// Updates the joystick knob and movement controls as the tracked pointer moves.
TOUCH_JOYSTICK.addEventListener('pointermove', (event) => {
   if (event.pointerId === activePointerId) {
      getTouchPosition(event);
      let joystickKnob = TOUCH_KNOB.getBoundingClientRect();
      maxGap = joystickPosition.width / 2 - joystickKnob.width / 2;
      updateJoystickOffset();
      if (Math.hypot(JOYSTICK_POSITION.moveX, JOYSTICK_POSITION.moveY) <= maxGap) setJoystickKnobOffset(JOYSTICK_POSITION.moveX, JOYSTICK_POSITION.moveY);
      setArrowKeyStates();
   }
});

// Centres the joystick and clears movement when the tracked pointer is lifted.
TOUCH_JOYSTICK.addEventListener('pointerup', (event) => {
   if (event.pointerId === activePointerId) {
      activePointerId = null;
      setJoystickKnobOffset(0, 0);
      resetArrowKeyStates();
   }
});

// Centres the joystick and clears movement if the browser cancels the tracked touch.
TOUCH_JOYSTICK.addEventListener('pointercancel', (event) => {
   if (event.pointerId === activePointerId) {
      activePointerId = null;
      setJoystickKnobOffset(0, 0);
      resetArrowKeyStates();
   }
});

/**
 * Stores the centre of the joystick in viewport coordinates.
 * @param {DOMRect} joystickPosition - The joystick’s size and position in the viewport.
 */
function getCentreOfJoystick(joystickPosition) {
   JOYSTICK_POSITION.centreX = joystickPosition.left + joystickPosition.width / 2;
   JOYSTICK_POSITION.centreY = joystickPosition.top + joystickPosition.height / 2;
}

/**
 * Stores the current touch position in viewport coordinates.
 * @param {PointerEvent} event - The event containing the pointer coordinates.
 */
function getTouchPosition(event) {
   JOYSTICK_POSITION.touchX = event.clientX;
   JOYSTICK_POSITION.touchY = event.clientY;
}

/**
 * Calculates how far the touch point is from the centre of the joystick.
 */
function updateJoystickOffset() {
   JOYSTICK_POSITION.moveX = JOYSTICK_POSITION.touchX - JOYSTICK_POSITION.centreX;
   JOYSTICK_POSITION.moveY = JOYSTICK_POSITION.touchY - JOYSTICK_POSITION.centreY;
}

/**
 * Moves the visible joystick knob relative to its centre.
 * @param {number} x - The horizontal offset in pixels.
 * @param {number} y - The vertical offset in pixels.
 */
function setJoystickKnobOffset(x, y) {
   TOUCH_KNOB.style.setProperty('--knob-x', `${x}px`);
   TOUCH_KNOB.style.setProperty('--knob-y', `${y}px`);
}

/**
 * Sets the movement key states based on the direction of the joystick.
 */
function setArrowKeyStates() {
   world.keyboard.LEFT = JOYSTICK_POSITION.moveX < 0;
   world.keyboard.RIGHT = JOYSTICK_POSITION.moveX > 0;
   world.keyboard.UP = JOYSTICK_POSITION.moveY < 0;
   world.keyboard.DOWN = JOYSTICK_POSITION.moveY > 0;
}

/**
 * Clears all four movement key states when joystick input ends.
 */
function resetArrowKeyStates() {
   world.keyboard.LEFT = false;
   world.keyboard.RIGHT = false;
   world.keyboard.UP = false;
   world.keyboard.DOWN = false;
}
