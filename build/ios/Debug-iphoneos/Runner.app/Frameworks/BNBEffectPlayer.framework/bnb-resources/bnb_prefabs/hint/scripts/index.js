'use strict';

const prefabs = require("bnb_js/prefabs");

let defaultFont;

const clamp = (x, min, max) => Math.max(min, Math.min(x, max));

class Hint extends prefabs.Base {
    constructor(spriteIdx=0) {
        super();
        const assets = bnb.scene.getAssetManager();

        const materialName = `shaders/hint/text:${spriteIdx}`
        const material = assets.findMaterial(materialName)
        if (!material) {
          bnb.log(`[WARN] Unable to find material "${materialName}"`)
          return
        }
    
        const parameters = material.getParameters()
        //TODO: unique uniforms
        this._color = parameters.find((parameter) => parameter.getName() == "text_color") 

        this._text_texture = bnb.scene.getAssetManager().findImage(`text_texture:${spriteIdx}`)?.asTextTexture();
        defaultFont = this._text_texture.getFont();

        this._entity = bnb.scene.getRoot().findChildByName(`hint_surface:${spriteIdx}`);
        this._transform = this._entity.getComponent(bnb.ComponentType.TRANSFORMATION).asTransformation();

        this._relTrans = new bnb.Vec3(0, 0, 0);

        this._relW = 30;
        this._relH = 10;
        
        bnb.eventListener.on("onUpdate", () => {
            this._updateTextSize();
            this._updateTranslation();
        })
    }

    font(filename) {
        this._text_texture.setFont(filename);
        return this;
    }

    color(color) {
        this._color.setVector4(prefabs.parseColor(color));
    }

    size(sz){
        [this._relW, this._relH] = sz.split(" ").map((c) => parseFloat(c));

        this._updateTextSize();
        return this;
    }

    text(t){
        this._text_texture.setText(t);
        return this;
    }

    translation(tr){
        [this._relTrans.x, this._relTrans.y] = tr.split(" ").map((c) => parseFloat(c));
        this._updateTranslation();
        return this;
    }

    rotation(rot){
        const [x, y, z] = rot.split(" ").map((c) => parseFloat(c) * (Math.PI / 180));
        this._transform.setRotation(new bnb.Vec3(x, y, z));
        return this;
    }

    _updateTextSize() {
        let surfWidth = bnb.scene.getSurfaceWidth();
        let surfHeight = bnb.scene.getSurfaceHeight();

        // geometric mean
        const relUnit = Math.sqrt(surfWidth * surfHeight) / 100;

        this._relW = clamp(this._relW, 0, 150);
        this._relH = clamp(this._relH, 0, 150);
        
        let w = this._relW * relUnit;
        let h = this._relH * relUnit;
        this._text_texture.setWidth(w);
        this._text_texture.setHeight(h);
        this._transform.setScale(new bnb.Vec3(w / surfWidth , h / surfHeight, 1));
    }

    _updateTranslation() {
        this._transform.setTranslation(
            new bnb.Vec3(
                this._relTrans.x / 100 * 2, 
                this._relTrans.y / 100 * 2, 
                1
            )
        );
    }

    clear(){
        this.font(defaultFont);
        this.color("1 1 1 1");
        this.size("30 10");
        this.text("");
        this.translation("0 0");
        this.rotation("0 0 0");
    }
}

exports = {
    Hint
}