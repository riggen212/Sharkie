const TOUCH_BUBBLE_ATTACK = document.getElementById('touchBubble');
const TOUCH_POISION_ATTACK = document.getElementById('touchPoison');
const TOUCH_SLAP_ATTACK = document.getElementById('touchSlap');
const TOUCH_JOYSTICK = document.getElementById('touchJoystick');
const TOUCH_KNOP = document.querySelector('.touch-joystick-knob');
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

TOUCH_ACTIONS.addEventListener('contextmenu', (event)=> {
    event.preventDefault();
})

TOUCH_BUBBLE_ATTACK.addEventListener('click', () => {
   world.character.bubbleAttacking = true;
});

TOUCH_POISION_ATTACK.addEventListener('click', () => {
   if (world.character.poison > 0) world.character.poisonAttacking = true;
});

TOUCH_SLAP_ATTACK.addEventListener('click', () => {
   world.character.slapAttacking = true;
});

TOUCH_JOYSTICK.addEventListener('pointerdown', (event) => {
   if (activePointerId === null) {
      activePointerId = event.pointerId;
      joystickPosition = TOUCH_JOYSTICK.getBoundingClientRect();
      getCentreOfJoystick(joystickPosition);
   }
});

TOUCH_JOYSTICK.addEventListener('pointermove', (event) => {
   if (event.pointerId === activePointerId) {
      getTouchPostion(event);
      let joystickKnop = TOUCH_KNOP.getBoundingClientRect();
      maxGap = joystickPosition.width / 2 - joystickKnop.width / 2;
      updateJoystickOffset();
      if (Math.hypot(JOYSTICK_POSITION.moveX, JOYSTICK_POSITION.moveY) <= maxGap) setJoystickKnobOffset(JOYSTICK_POSITION.moveX, JOYSTICK_POSITION.moveY);
      setArrowKeyStates();
   }
});

TOUCH_JOYSTICK.addEventListener('pointerup', (event) => {
   if (event.pointerId === activePointerId) {
      activePointerId = null;
      setJoystickKnobOffset(0, 0);
      resetArrowKeyStates();
   }
});

TOUCH_JOYSTICK.addEventListener('pointercancel', (event) => {
   if (event.pointerId === activePointerId) {
      activePointerId = null;
      setJoystickKnobOffset(0, 0);
      resetArrowKeyStates();
   }
});

function getCentreOfJoystick(joystickPosition) {
   JOYSTICK_POSITION.centreX = joystickPosition.left + joystickPosition.width / 2;
   JOYSTICK_POSITION.centreY = joystickPosition.top + joystickPosition.height / 2;
}

function getTouchPostion(event) {
   JOYSTICK_POSITION.touchX = event.clientX;
   JOYSTICK_POSITION.touchY = event.clientY;
}

function updateJoystickOffset() {
   JOYSTICK_POSITION.moveX = JOYSTICK_POSITION.touchX - JOYSTICK_POSITION.centreX;
   JOYSTICK_POSITION.moveY = JOYSTICK_POSITION.touchY - JOYSTICK_POSITION.centreY;
}

function setJoystickKnobOffset(x, y) {
   TOUCH_KNOP.style.setProperty('--knob-x', `${x}px`);
   TOUCH_KNOP.style.setProperty('--knob-y', `${y}px`);
}

function setArrowKeyStates() {
   world.keyboard.LEFT = JOYSTICK_POSITION.moveX < 0;
   world.keyboard.RIGHT = JOYSTICK_POSITION.moveX > 0;
   world.keyboard.UP = JOYSTICK_POSITION.moveY < 0;
   world.keyboard.DOWN = JOYSTICK_POSITION.moveY > 0;
}

function resetArrowKeyStates() {
   world.keyboard.LEFT = false;
   world.keyboard.RIGHT = false;
   world.keyboard.UP = false;
   world.keyboard.DOWN = false;
}
