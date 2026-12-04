class World {
    character = new Character();
    currentLevel = levelOne;
    canvas;
    ctx;
    keyboard;
    cameraOffsetX = 0;

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.setWorld();
        this.draw();
        this.character.applyGravity(this);
        this.checkCollisions();
    }

    checkCollisions() {
        setInterval(() => {
            this.currentLevel.enemies.forEach((enemy) => {
                if (this.character.iaColliding(enemy)) {
                    this.character.hit(this.currentLevel.enemyDamgage);
                    console.log("HealthPoints: ", this.character.hp);
                }
            });
        }, 200);
    }

    draw() {
        this.drawWorld();
        this.repeatDrawWorld();
    }

    drawWorld() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.translate(this.cameraOffsetX, 0);
        this.addObjectsToMap(this.currentLevel.backgroundObjects);
        this.addToMap(this.character);
        this.addObjectsToMap(this.currentLevel.enemies);
        this.ctx.translate(-this.cameraOffsetX, 0);
        this.addObjectsToMap(this.currentLevel.statusObject);
        this.drawStatusBarValues();
    }

    repeatDrawWorld() {
        let self = this;
        requestAnimationFrame(function () {
            self.draw();
        });
    }

    setWorld() {
        this.character.world = this;
        this.currentLevel.world = this;
    }

    drawText(ctx, x, y, value) {
        ctx.font = "bold 48px Luckiest Guy";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(value, x, y);
    }
    drawStatusBarValues() {
        this.drawText(this.ctx, this.currentLevel.statusObject[0].x + 70, this.currentLevel.statusObject[0].y + 80, this.character.poison);
        this.drawText(this.ctx, this.currentLevel.statusObject[1].x + 85, this.currentLevel.statusObject[1].y + 80, this.character.hp);
        this.drawText(this.ctx, this.currentLevel.statusObject[2].x + 90, this.currentLevel.statusObject[2].y + 72, this.character.coins);
    }

    addToMap(e) {
        if (e.otherDirection) {
            this.reflectImage(e);
        }
        e.draw(this.ctx);
        e.drawFrame(this.ctx);
        if (e.otherDirection) {
            this.reflectImageBack(e);
        }
    }

    addObjectsToMap(obj) {
        obj.forEach((e) => {
            this.addToMap(e);
        });
    }

    reflectImage(e) {
        this.ctx.save();
        this.ctx.translate(e.width, 0);
        this.ctx.scale(-1, 1);
        e.x = e.x * -1;
    }

    reflectImageBack(e) {
        e.x = e.x * -1;
        this.ctx.restore();
    }
}
