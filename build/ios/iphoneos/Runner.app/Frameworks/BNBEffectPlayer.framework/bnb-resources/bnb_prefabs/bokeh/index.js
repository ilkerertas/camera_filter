'use strict';

const prefabs = require("bnb_js/prefabs");

const bokeh_default_samples = 16;

class Bokeh extends prefabs.Base {
    constructor() {
        super();

        const bokeh_mat = bnb.scene.getAssetManager().findMaterial("bokeh/shaders/bokeh_v");
        this.bokeh_samples_param = bokeh_mat.findParameter("bokeh_samples");
    }

    samples(samples_count) {
        const clamped_samples = Math.min(Math.max(samples_count, 8), 24);
        this.bokeh_samples_param.setVector4(new bnb.Vec4(clamped_samples, 0, 0, 0));
    }

    clear() {
        this.samples(bokeh_default_samples);
    }
}

exports = {
    Bokeh
}
