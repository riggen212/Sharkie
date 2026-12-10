class MovableObject extends DrawbleObject {
    speed = 0.5;
    otherDirection = false;

    speedY = 0;
    acceleration = 0.04;

    hp = 100;
    lastHit = 0;
    PLAYED_ANIMATION;

    moveLeft(isFish) {
        this.x -= this.speed;
        if (!isFish) this.world.cameraOffsetX = -this.x + 100;
    }

    moveRight() {
        this.x += this.speed;
        this.world.cameraOffsetX = -this.x + 100;
    }

    moveUp() {
        this.y -= this.speed;
    }

    moveDown() {
        this.y += this.speed;
    }

    isColliding(e) {
        return (
            this.x + this.collisionOffsetX + this.width - this.collisionOffsetWidth > e.x + e.collisionOffsetX &&
            this.y + this.collisionOffsetY + this.height - this.collisionOffseHeight > e.y + e.collisionOffsetY &&
            this.x + this.collisionOffsetX < e.x + e.collisionOffsetX + (e.width - e.collisionOffsetWidth) &&
            this.y + this.collisionOffsetY < e.y + e.collisionOffsetY + (e.height - e.collisionOffseHeight)
        );
    }

    hit(damage) {
        this.hurt = true;
        this.hp -= damage;
        if (this.hp < 0) {
            this.hp = 0;
        } else {
            this.lastHit = new Date().getTime();
        }
    }

    isHurt() {
        let timePassed = new Date().getTime() - this.lastHit;
        timePassed = timePassed / 1000;
        return timePassed < 5;
    }

    isDead() {
        return this.hp == 0;
    }

    applyGravity(world) {
        const interval = setInterval(() => {
            if (this.isDead()) {
                this.stopAnimation(interval);
            } else if (this.y < 200 && !world.keyboard.UP) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            } else this.speedY = 0;
        }, 1000 / 25);
    }

    animateObject(images) {
        let index = this.currentImage % images.length;
        let path = images[index];
        this.img = this.imageCache[path];
        this.currentImage++;
    }

    animate(images) {
        this.currentImage = 0;
        setInterval(() => {
            this.animateObject(images);
        }, 160);
    }
}
