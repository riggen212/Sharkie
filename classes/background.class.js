class BackgroundObject extends MovableObject {
  y = 0;
  width = 900;
  height = 480;

  /**
   * Loads and positions a background image for one section of the level.
   * @param {string} path - Path to the image.
   * @param {number} x - Horizontal position in the level, in pixels.
   * @param {boolean} otherDirection - Whether to mirror the image.
   */
  constructor(path, x, otherDirection) {
    super().loadImage(path);
    this.x = x;
    this.otherDirection = otherDirection;
  }
}