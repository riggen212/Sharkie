class BubbleAttack extends MovableObject {
    // attackSpeedX = 10;
    height = 45;
    width = 45;
    speed = 3;
    damage = 50;

    collisionOffsetX = 0;
    collisionOffsetY = 0;
    collisionOffsetWidth = 0;
    collisionOffseHeight = 0;

    bubbleMovementInterval;

    constructor(x, y) {
        super().loadImage("img/1_sharkie/4_attack/bubble_trap/bubble.png");

        this.x = x + 240;
        this.y = y + 170;
        
        this.startBubbleAttack();
    }

    startBubbleAttack() {
        this.bubbleMovementInterval = setInterval(() => {
            this.x += this.speed;
        }, 1000 / 25);
    }
}
