class Fish extends MovableObject {
    height = 120;
    width = 120;
    collisionOffsetX = 5;
    collisionOffsetY = 14;
    collisionOffsetWidth = 20;
    collisionOffseHeight = 50;

    world;

    movementInterval;
    animationInterval;

    FISH_PUFFER_IMAGES = [
        "img/2_enemy/1_puffer_fish/1_swim/1.swim1.png",
        "img/2_enemy/1_puffer_fish/1_swim/1.swim2.png",
        "img/2_enemy/1_puffer_fish/1_swim/1.swim3.png",
        "img/2_enemy/1_puffer_fish/1_swim/1.swim4.png",
        "img/2_enemy/1_puffer_fish/1_swim/1.swim5.png",
    ];

    constructor(x, y) {
        super().loadImage("img/2_enemy/1_puffer_fish/1_swim/1.swim1.png");
        this.loadImages(this.FISH_PUFFER_IMAGES);
        this.x = (700 + x) + Math.random() * 500;
        this.y = y + Math.random() * 220;
        this.speed = 0.3 + Math.random() * 0.5;

        this.animate();
    }

    animate() {
        this.movementInterval = setInterval(() => {
            this.moveLeft(true);
        }, 1000 / 60);

        this.animationInterval = setInterval(() => {
            this.animateObject(this.FISH_PUFFER_IMAGES);
        }, 160);
    }
}
