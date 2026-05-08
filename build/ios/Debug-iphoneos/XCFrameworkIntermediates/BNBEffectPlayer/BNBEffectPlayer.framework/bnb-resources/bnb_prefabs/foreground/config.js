'use strict';

const prefabs = require("bnb_js/prefabs");

const ContentMode = {
  SCALE_TO_FILL: 0,
  FILL: 1,
  FIT: 2,
}

class Foreground extends prefabs.Base {
    constructor() {
        super();
        const assets = bnb.scene.getAssetManager();
        const materialName = `shaders/foreground`;
        this._material = assets.findMaterial(materialName);
        if (!this._material) {
            bnb.log(`[WARN] Unable to find material "${materialName}"`);
            return;
        }
        this._foreground_texture = assets.findImage("foreground_texture")?.asTexture();
        this._foreground_video = assets.findImage("foreground_video")?.asVideo();
        this._foreground_input_mask = this._material.findParameter("foreground_input_mask");
        this._foreground_rotation_mode = this._material.findParameter("foreground_rotation_mode");
        
        this.foreground_rotation_mode = new bnb.Vec4(0.0, ContentMode.SCALE_TO_FILL, 0.0, 0.0);
    }

    /** Set foreground texture */
    filename(filename) {
        if (is_video(filename)) {
            this._foreground_video.load(filename, (success) => {
                if (success) {
                    this._foreground_video.asMedia().setLooped(true);
                    this._foreground_video.asMedia().play();
                    this._foreground_input_mask.setVector4(new bnb.Vec4(0.0, 1.0, 0.0, 0.0));
                }
            });
        } else {
            this._foreground_texture.load(filename);
            this._foreground_input_mask.setVector4(new bnb.Vec4(1.0, 0.0, 0.0, 0.0));
        }

        return this;
    }

    /**
     * @param blending_mode String; one of "off", "alpha", "premul_alpha",
     * "alpha_rgba", "screen", "add", "multiply", "min", "max"
     */
    _blend(blending_mode) {
        blending_mode = blending_mode.toUpperCase();

        if (!(blending_mode in bnb.BlendingMode)) {
            throw new Error(`Unknown blending_mode ${blending_mode}`);
        }
    }

    rotation(angle) {
        this.foreground_rotation_mode.x = angle;
        this._foreground_rotation_mode.setVector4(this.foreground_rotation_mode);
    }

    /**
     * Sets the texture content mode
     * @param {"scale_to_fill" | "fill" | "fit"} mode - content mode
     */
    contentMode(mode) {
        this.foreground_rotation_mode.y = ContentMode[mode.toUpperCase()];
        this._foreground_rotation_mode.setVector4(this.foreground_rotation_mode);
    }

    /** Resets any settings applied */
    clear() {
        this.filename("");
        this.rotation(0.0);
        this.contentMode("scale_to_fill");
        this._foreground_input_mask.setVector4(new bnb.Vec4(0.0, 0.0, 0.0, 0.0));
    }
}

exports = {
    Foreground
}

function is_video(filename)
{
    var extension = filename.split('.').pop();
    return (['mp4', 'avi', 'flv', 'mkv', 'mov', 'mts', 'webm', 'wmv', 'gif'].indexOf(extension) > -1)
        || (['MP4', 'AVI', 'FLV', 'MKV', 'MOV', 'MTS', 'WEBM', 'WMV', 'GIF'].indexOf(extension) > -1);
}
