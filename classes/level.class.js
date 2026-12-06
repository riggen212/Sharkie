class Level {
    enemies;
    backgroundObjects;
    levelWidth;
    statusObject;
    world;
    enemyDamage;
    bubbleDamage;

    symboleX = 20;
    symboleY = 10;

    layerStartOne = 0;
    layerStartTwo = 900;

    backgroundFolderPath = "img/3_background/legacy/layers/";
    backgroundImgages = ["_water/d", "_fondo_2/d", "_fondo_1/d", "_floor/d", "_light/"];
    symboles = ["img/4_marcadores/green/100_copia_5.png", "img/4_marcadores/green/100_copia_3.png", "img/4_marcadores/green/100_copia_6.png"];

    constructor(enemies, backgroundObjects, symboles, levelWidth, enemyDamage, bubbleDamage) {
        this.enemyDamage = enemyDamage;
        this.bubbleDamage = bubbleDamage;
        this.enemies = enemies;
        this.backgroundObjects = backgroundObjects;
        this.statusObject = symboles;
        this.levelWidth = levelWidth;
        for (let index = 1; index <= this.levelWidth; index++) {
            let numb = 5;
            this.createBackgroundPair(index, numb);
        }
        this.createStatusBar();
    }

    createBackgroundPart(numb, layer, layerStart, otherDirection) {
        for (let i = 0; i < 5; i++) {
            let path = this.backgroundFolderPath + numb + this.backgroundImgages[i] + layer + ".png";
            this.backgroundObjects.push(new BackgroundObject(path, layerStart, otherDirection));
            numb--;
        }
    }

    createBackgroundPair(index, numb) {
        let otherDirection = index % 2 === 0;
        let layer = otherDirection ? 2 : 1;

        this.createBackgroundPart(numb, layer, this.layerStartOne, otherDirection);
        layer = otherDirection ? 1 : 2;
        this.createBackgroundPart(numb, layer, this.layerStartTwo, otherDirection);

        this.layerStartOne += 1800;
        this.layerStartTwo += 1800;
    }

    createStatusBar() {
        for (let i = 0; i < this.symboles.length; i++) {
            if (i == this.symboles.length - 1) {
                this.symboleY += 8;
            }
            let path = this.symboles[i];
            this.statusObject.push(new StatusBar(path, this.symboleX, this.symboleY));
            this.symboleX += 160;
        }
        this.symboleX = 20;
        this.symboleY = 10;
    }

    getTextX() {
        return this.textX;
    }

    getTextY() {
        return this.textY;
    }
}
