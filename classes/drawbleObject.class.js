class DrawbleObject {
    x;
    y;
    height;
    width;
    img;
    imageCache = {};
    currentImage = 0;
    world;

    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
    }

    stopAnimation(interval) {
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

    drawFrame(ctx) {
        if (this instanceof Character || this instanceof Puffer || this instanceof BubbleAttack || this instanceof Coin) {
            ctx.beginPath();
            ctx.lineWidth = "5";
            ctx.strokeStyle = "transparent";
            ctx.rect(
                this.x + this.collisionOffsetX,
                this.y + this.collisionOffsetY,
                this.width - this.collisionOffsetWidth,
                this.height - this.collisionOffseHeight,
            );
            ctx.stroke();
        }
    }
}
