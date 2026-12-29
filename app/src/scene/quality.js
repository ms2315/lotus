const isPhone = Math.min(window.screen.width, window.screen.height) < 700;

/** What the device is asked to draw. */
export const QUALITY = {
  pixelRatio: Math.min(window.devicePixelRatio || 1, isPhone ? 1.75 : 2),
  petalTextureWidth: isPhone ? 768 : 1024,
  fireflies: isPhone ? 45 : 80,
};

const MIN_PIXEL_RATIO = 0.9;
const WINDOW = 60; // frames per measurement
const SLOW_FRAME_MS = 30;

/** Watches the frame rate and lowers the resolution on devices that cannot keep up. */
export class QualityGovernor {
  pixelRatio = QUALITY.pixelRatio;
  #frames = 0;
  #slowFrames = 0;

  /** Returns true when the pixel ratio has just changed. */
  measure(frameMs) {
    if (frameMs >= 400) return false; // the tab was in the background
    this.#frames++;
    if (frameMs > SLOW_FRAME_MS) this.#slowFrames++;
    if (this.#frames < WINDOW) return false;

    const tooSlow = this.#slowFrames > 40 && this.pixelRatio > MIN_PIXEL_RATIO;
    this.#frames = 0;
    this.#slowFrames = 0;
    if (tooSlow) this.pixelRatio = Math.max(MIN_PIXEL_RATIO, this.pixelRatio * 0.8);
    return tooSlow;
  }
}
