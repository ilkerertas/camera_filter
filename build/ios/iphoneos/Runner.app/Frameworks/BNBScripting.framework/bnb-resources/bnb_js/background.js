const prefabs = require('bnb_js/prefabs');

const assets = bnb.scene.getAssetManager()

const ContentMode = {
  SCALE_TO_FILL: 0,
  FILL: 1,
  FIT: 2,
}

const BlendMode = {
  /** Traditional alpha blending */
  DEFAULT: 0,
  SCREEN: 1,
  /** Alpha channel is on the right side of input texture */
  SPLIT_ALPHA: 2,
  MULTIPLY: 3,
}

exports = new class Background extends prefabs.Base {
  constructor() {
    super()

    const camera = assets.findImage("camera") || assets.findImage("camera_image")
    if (!camera) throw new Error("Unable to find 'camera' or 'camera_image' image which is mandatory")

    const proceduralTexture = camera.asProceduralTexture()
    if (!proceduralTexture)
      throw new Error(
        "The Background feature requires 'camera' image to be of type 'procedural_texture'",
      )
    const composer = proceduralTexture.asCameraComposer()

    this._background = composer

    this.useFilter(true)
  }

  /**
   * Sets the background color
   * @param {string} color - "R G B A" color
   */
  color(color) {
    const colorVec = prefabs.parseColor(color);
    this._background.setBackgroundColor(colorVec.x, colorVec.y, colorVec.z, colorVec.w);
  }

  /**
   * Specifies the color of the area not covered by background texture (e.g. `contentMode` `FIT`).
   * Black by default. Transparency (`A`) is a conventional argument only and currently ignored 
   * (use `1` for it).
   * @param {string} color - "R G B A" color
   */
  clearColor(color) {
    const colorVec = prefabs.parseColor(color);
    this._background.setClearColor(colorVec.x, colorVec.y, colorVec.z, colorVec.w);
  } 

  /**
   * Sets the background transparency from 0 to 1
   * @param {number} value - transparency value in [0, 1] range
   */
  transparency(value) {
    this._background.setTransparencyFactor(1 - value)
  }

  /**
   * Sets the file (image or video) as background texture
   * @param {string|null} filename - path to the file to be loaded
   * @param {boolean} play - play video after load finished
   * @param {boolean} loop - loop video playback
   */
  texture(filename, play = true, loop = true) {
    return this._background.setBackgroundImage(filename || "", play, loop);
  }

  /**
   * Sets the file (image) as background texture
   * @param {int} fd - file descriptor
   */
  textureImageByFd(fd) {
    this._background.setBackgroundImageByFd(fd)
  }

  /**
   * Sets the file (video) as background texture
   * @param {int} fd - file descriptor
   * @param {boolean} play - play video after load finished
   * @param {boolean} loop - loop video playback
   */
  textureVideoByFd(fd, play = true, loop = true) {
    this._background.setBackgroundVideoByFd(fd, play, loop)
  }

  /**
   * Rotates the background texture clockwise in degrees
   * @param {number} angle - rotation angle in degrees
   */
  rotation(angle) {
    this._background.setRotation(-angle)
  }

  /**
   * Scales the background texture
   * @param {number} factor - scale factor
   */
  scale(factor) {
    this._background.setScale(factor, factor)
  }

  /**
   * Sets the texture content mode
   * @param {"scale_to_fill" | "fill" | "fit"} mode - content mode
   */
  contentMode(mode) {
    this._background.setContentMode(ContentMode[mode.toUpperCase()])
  }

  /**
   * Sets bacground texture blending mode. See `BlendMode`.
   * @param {"default" | "screen" | "split_alpha", "multiply"} mode
   */
  blendMode(mode) {
    this._background.setBlendMode(BlendMode[mode.toUpperCase()])
  }

  /**
   * Sets the background blur radius
   * @param {number} [radius=0.5] - blur radius in [0, 1] range
   */
  blur(radius = 0.5) {
    radius *= 5
    this._background.enableBlur(radius > 0)
    this._background.setBlurRadius(radius)
  }

  /**
   * Access to underlying video object 
   */
  getBackgroundVideo() {
    return this._background.getBackgroundVideo()
  }

 /**
  * Set offset for the camera image relative to the center of the image.
  * @param {string} originXY - "X Y" offsets
  */
  cameraVideoOrigin(originXY) {
    var values = originXY.split(" ");
    var originX = parseFloat(values[0]);
    var originY = parseFloat(values[1]);
    bnb.scene.setCameraVideoOrigin(originX, originY);
  }

 /**
  * Set scale factor for the camera image relative to the center of the image.
  * @param {string} scaleXY - "X Y" scale factor
  */
  cameraVideoScale(scaleXY) {
    var values = scaleXY.split(" ");
    var scaleX = parseFloat(values[0]);
    var scaleY = parseFloat(values[1]);
    bnb.scene.setCameraVideoScale(scaleX, scaleY);
  }

  /**
  * Enables/disables filter for smoothing segmentation mask contours.
  * @param {bool} use - turns on/off filter
  */
  useFilter(use) {
    this._background.enableFilter(use);
  }

  /** Removes the background color and texture, resets any settings applied */
  clear() {
    this.color("0 0 0 0")
    this.transparency(0)
    this.texture(null)
    this.rotation(0)
    this.scale(1)
    this.contentMode("fill")
    this.blur(0)
    this.cameraVideoScale("1 1")
    this.cameraVideoOrigin("0 0")
    this.useFilter(true)
  }
}
