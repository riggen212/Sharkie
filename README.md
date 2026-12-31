# Sharkie

Sharkie is a 2D browser game built with vanilla JavaScript and HTML5 Canvas. A whale blocks the reef exit. Help Sharkie dodge enemies, collect coins and poison bottles, and drive the whale away.

## Run locally

Open `index.html` in your browser and select **Start**.

The game runs in landscape mode on desktop, phones, and tablets. Select **How to Play** on the start screen to see the controls for your device.

## Controls

| Action | Desktop | Touch |
| --- | --- | --- |
| Swim | Arrow keys | Drag the joystick |
| Blow a bubble | Space | Bubble |
| Blow a poison bubble | D | Poison |
| Swing your tail | S | Slap |

A poison bubble uses one dose of poison. Collect bottles to refill your supply.

Use **Mute** to turn all game sounds on or off. The game remembers your choice. **Back to Menu** ends the current round, and **Try Again** starts a fresh round from the result screen.

## Project structure

| Path | Contents |
| --- | --- |
| `index.html` | Start screen, game canvas, and instructions |
| `script.js` | Screen navigation and round setup |
| `classes/` | Game world, player, enemies, and other game objects |
| `scripts/` | Keyboard input, touch controls, audio, and level settings |
| `style.css` and `styles/` | Shared styles and responsive layouts |
| `img/`, `audio/`, and `font/` | Local game assets |

The Luckiest Guy font is bundled with its license. [Font license](font/license.txt)
