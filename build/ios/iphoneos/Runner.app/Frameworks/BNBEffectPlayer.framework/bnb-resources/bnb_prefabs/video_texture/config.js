'use strict';

const prefabs = require("bnb_js/prefabs");

const AlphaMode = {
    /* 1 */ COMBINED: 1.0,
    /* 2 */ SEPARATE: 2.0,
}

class VideoTexture extends prefabs.Base {
    constructor(faceIndex=0) {
        super();
        const assets = bnb.scene.getAssetManager();
        const materialName = `mat_video_texture`;
        const material = assets.findMaterial(materialName);
        if (!material) {
            bnb.log(`[WARN] Unable to find material "${materialName}"`);
            return;
        }
        this._video_texture = assets.findImage("video_texture_src")?.asVideo();
        this._alpha_texture = assets.findImage("alpha_texture_src")?.asVideo();

        const parameters = material.getParameters();
        this._alpha = parameters.find((parameter) => parameter.getName() == "use_alpha");

        const entity = bnb.scene.getRoot().findChildByName(`video_texture:${faceIndex}`);
        this._transform = entity.getComponent(bnb.ComponentType.TRANSFORMATION).asTransformation();

        this._alpha_param = 0.;

        this._video_loaded = false;
        this._alpha_loaded = false;
    }

    _mesh() {}

    video(filename) {
        this._video_loaded = false;

        this._video_texture.load(filename, (success) => {
            if (success) {
                this._video_loaded = true;
                
                if (this._alpha_param == 0.)
                    return //still undefined. wait for useSeparateAlpha()

                if (this._alpha_param == AlphaMode.COMBINED) {
                    this._video_texture.asMedia().setLooped(true);
                    this._video_texture.asMedia().play();
                    return;
                }

                if (this._alpha_param == AlphaMode.SEPARATE && this._alpha_loaded == false)
                    return; //wait for _alpha_texture
                                
                this._video_texture.asMedia().setLooped(true);
                this._alpha_texture.asMedia().setLooped(true);
                this._video_texture.asMedia().play();
                this._alpha_texture.asMedia().play();
            }
        });
    }

    alpha(filename) {
        this._alpha_loaded = false;
            
        this._alpha_texture.load(filename, (success) => {
            if (success) {
                this._alpha_loaded = true;
                
                if (this._alpha_param == 0.)
                    return //still undefined. wait for useSeparateAlpha()
                            
                if (this._video_loaded == false)
                    return;
                    
                this._video_texture.asMedia().setLooped(true);
                this._alpha_texture.asMedia().setLooped(true);
                this._video_texture.asMedia().play();
                this._alpha_texture.asMedia().play();
            }
        });
    }

    useSeparateAlpha(use) {
        if (use) {
            this._alpha_param = AlphaMode.SEPARATE;
            this._alpha.setVector4(new bnb.Vec4(this._alpha_param, 0., 0., 1.));

            if (this._video_loaded && this._alpha_loaded) {
                this._video_texture.asMedia().setLooped(true);
                this._alpha_texture.asMedia().setLooped(true);
                this._video_texture.asMedia().play();
                this._alpha_texture.asMedia().play();
            }
        } else {
            this._alpha_param = AlphaMode.COMBINED;
            this._alpha.setVector4(new bnb.Vec4(this._alpha_param, 0., 0., 1.));
            
            if (this._video_loaded) {
                this._video_texture.asMedia().setLooped(true);
                this._video_texture.asMedia().play();
            }
        }
    }

    translation(tr) {
        const [x, y, z] = tr.split(" ").map((c) => parseFloat(c));
        this._transform.setTranslation(new bnb.Vec3(x, y, z));
    }

    scale(scale) {
        const [x, y, z] = scale.split(" ").map((c) => parseFloat(c));
        this._transform.setScale(new bnb.Vec3(x, y, z));
    }

    rotation(rot) {
        const [x, y, z] = rot.split(" ").map((c) => parseFloat(c) * (Math.PI / 180));
        this._transform.setRotation(new bnb.Vec3(x, y, z));
    }

    /** Resets any settings applied */
    clear() {
        this.translation("0 0 0");
        this.scale("1 1 1");
        this.rotation("0 0 0");

        this._video_loaded = false;
        this._alpha_loaded = false;

        if (this._alpha_param == AlphaMode.COMBINED) {
            this._video_texture.asMedia().stop();
            this._alpha_texture.asMedia().stop();
        } else if (this._alpha_param == AlphaMode.SEPARATE) {
            this._video_texture.asMedia().stop();
        }

        this._alpha_param = 0.;
    }
}

exports = {
    VideoTexture
}
