class StatusBar extends DrawbleObject {
    height = 100;
    width = 100;

    constructor(path, x, y) {
        super().loadImage(path);
        this.x = x;
        this.y = y;
    }
}
