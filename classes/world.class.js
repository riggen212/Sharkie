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
          this.currentLevel.enemies.forEach( (enemy) => {
            if (this.character.iaColliding(enemy)) {
                this.character.hp -= 10;
                console.log('HealthPoints: ', this.character.hp);   
            };
          })
        }, 200)
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.translate(this.cameraOffsetX, 0);
        this.addObjectsToMap(this.currentLevel.backgroundObjects);
        this.addToMap(this.character);
        this.addObjectsToMap(this.currentLevel.enemies);
        this.ctx.translate(-this.cameraOffsetX, 0);

        let self = this;
        requestAnimationFrame(function () {
            self.draw();
        });
    }

    setWorld() {
        this.character.world = this;
    }

    addToMap(e) {
        if (e.otherDirection) {
          this.reflectImage(e);
        }
        e.draw(this.ctx);
        e.drawFrame(this.ctx);
        if (e.otherDirection) {
          this.reflectImageBack(e)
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
