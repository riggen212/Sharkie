class MovableObject {
    x;
    y;
    img;
    imageCache = {};
    currentImage = 0;
    speed = 0.5;
    otherDirection = false;

    height;
    width;

    speedY = 0;
    acceleration = 0.04;

    hp = 100;
    lastHit = 0;
    PLAYED_ANIMATION;

    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
    }

    drawFrame(ctx) {
        if (this instanceof Character || this instanceof Fish) {
            ctx.beginPath();
            ctx.lineWidth = "10";
            ctx.strokeStyle = "blue";
            ctx.rect(
                this.x + this.collisionOffsetX,
                this.y + this.collisionOffsetY,
                this.width - this.collisionOffsetWidth,
                this.height - this.collisionOffseHeight,
            );
            ctx.stroke();
        }
    }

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

    iaColliding(e) {
        return (
            this.x + this.collisionOffsetX + this.width - this.collisionOffsetWidth > e.x + e.collisionOffsetX &&
            this.y + this.collisionOffsetY + this.height - this.collisionOffseHeight > e.y &&
            this.x + this.collisionOffsetX < e.x + e.collisionOffsetX &&
            this.y + this.collisionOffsetY < e.y + e.collisionOffsetY + (e.height - e.collisionOffseHeight)
        );
    }

    hit() {
        this.hurt = true;
        this.hp -= 10;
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
                this.stopIntro(interval);
            } else if (this.y < 200 && !world.keyboard.UP) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            } else this.speedY = 0;
        }, 1000 / 25);
    }

    stopIntro(interval) {
        clearInterval(interval);
    }

    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    loadImages(arr) {
        arr.forEach((e) => {
            let img = new Image();
            img.src = e;
            this.imageCache[e] = img;
        });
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
