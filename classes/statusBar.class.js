class StatusBar extends DrawableObject {
    height = 100;
    width = 100;

    /**
     * Loads a status bar icon and positions it on the canvas.
     * @param {string} path - Path to the icon image.
     * @param {number} x - Horizontal position on the canvas, in pixels.
     * @param {number} y - Vertical position on the canvas, in pixels.
     */
    constructor(path, x, y) {
        super().loadImage(path);
        this.x = x;
        this.y = y;
    }
}
