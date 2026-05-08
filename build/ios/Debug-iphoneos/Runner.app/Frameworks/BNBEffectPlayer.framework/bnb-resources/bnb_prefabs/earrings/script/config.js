'use strict';

const prefabs = require("bnb_js/prefabs");

bnb.scene.enableRecognizerFeature(bnb.FeatureID.EARS);

class Earrings extends prefabs.Base {
    constructor(faceIndex=0) {
        super();

        const FT = bnb.scene.getRoot().findChildByName(`face_tracker:${faceIndex}`);
        
        const leftEarring = FT.findChildByName("left");
        this._leftEarringTransform = leftEarring.getComponent(bnb.ComponentType.TRANSFORMATION).asTransformation();
        this._meshInstanceLeft = leftEarring.getComponent(bnb.ComponentType.MESH_INSTANCE).asMeshInstance();
        this._physicsLeft = this._meshInstanceLeft.getPhysicsSimulator();

        const rightEarring = FT.findChildByName("right");
        this._rightEarringTransform = rightEarring.getComponent(bnb.ComponentType.TRANSFORMATION).asTransformation();
        this._meshInstanceRight = rightEarring.getComponent(bnb.ComponentType.MESH_INSTANCE).asMeshInstance();
        this._physicsRight = this._meshInstanceRight.getPhysicsSimulator();

        this._leftTranslation = new bnb.Vec3(0.0, 0.0, 0.0);
        this._rightTranslation = new bnb.Vec3(0.0, 0.0, 0.0);

        bnb.eventListener.on("onFRXUpdate", () => {
            const [left, right] = FT.getComponent(bnb.ComponentType.FACE_TRACKER).asFaceTracker().getEars();
            
            if (left) {
                leftEarring.setActive(left.visible);
                const translate = new bnb.Vec3(
                    left.translate.x + this._leftTranslation.x,
                    left.translate.y + this._leftTranslation.y,
                    left.translate.z + this._leftTranslation.z
                );
                this._leftEarringTransform.setTranslation(translate);
            }
            if (right) {
                rightEarring.setActive(right.visible);
                const translate = new bnb.Vec3(
                    right.translate.x + this._rightTranslation.x,
                    right.translate.y + this._rightTranslation.y,
                    right.translate.z + this._rightTranslation.z
                );
                this._rightEarringTransform.setTranslation(translate);
            }
        });
    }

    _meshLeft() {}
    _meshRight() {}
    _usePhysics() {}

    setPrefabSettings(state) {
        this.clear();

        if (typeof state.left === "object" && state.left !== null) {
            const left = state.left;
            if (left.scale) {
                this.scale(left.scale, true);
            }
            if (left.rotation) {
                this.rotation(left.rotation, true);
            }
            if (left.translation) {
                this.translation(left.translation, true);
            }
            if (left.gravity) {
                this.gravity(left.gravity, true);
            }
            if (left.damping) {
                this.damping(left.damping, true);
            }
            if (left.bones) {
                this.bones(left.bones, true);
            }
            if (left.animation) {
                this.animation(left.animation, true);
            }
        }
        if (typeof state.right === "object" && state.right !== null) {
            const right = state.right;
            if (right.scale) {
                this.scale(right.scale, false);
            }
            if (right.rotation) {
                this.rotation(right.rotation, false);
            }
            if (right.translation) {
                this.translation(right.translation, false);
            }
            if (right.gravity) {
                this.gravity(right.gravity, false);
            }
            if (right.damping) {
                this.damping(right.damping, false);
            }
            if (right.bones) {
                this.bones(right.bones, false);
            }
            if (right.animation) {
                this.animation(right.animation, false);
            }
        }
        if (typeof state.bonesInMvSpace === "string" && state.bonesInMvSpace) {
            this.bonesInMvSpace(state.bonesInMvSpace);
        }
    }
    
    scale(scale, isLeft) {
        const [x, y, z] = scale.split(" ").map((c) => parseFloat(c));
        if (isLeft) {
            this._leftEarringTransform.setScale(new bnb.Vec3(x, y, z));
        } else {
            this._rightEarringTransform.setScale(new bnb.Vec3(x, y, z));
        }
        
        return this;
    }
    
    rotation(rot, isLeft) {
        const [x, y, z] = rot.split(" ").map((c) => parseFloat(c) * (Math.PI / 180));
        if (isLeft) {
            this._leftEarringTransform.setRotation(new bnb.Vec3(x, y, z));
        } else {
            this._rightEarringTransform.setRotation(new bnb.Vec3(x, y, z));
        }

        return this;
    }

    translation(tr, isLeft) {
        const [x, y, z] = tr.split(" ").map((c) => parseFloat(c));
        if (isLeft) {
            this._leftTranslation = new bnb.Vec3(x, y, z);
        } else {
            this._rightTranslation = new bnb.Vec3(x, y, z);
        }

        return this;
    }

    gravity(vector, isLeft) {
        const [x, y, z] = vector.split(" ").map((c) => parseFloat(c));
        if (isLeft) {
            this._physicsLeft?.setGravity(new bnb.Vec3(x, y, z));
        } else {
            this._physicsRight?.setGravity(new bnb.Vec3(x, y, z));
        }

        return this;
    }

    damping(value, isLeft) {
        if (isLeft) {
            this._physicsLeft?.setDamping(parseFloat(value));
        } else {
            this._physicsRight?.setDamping(parseFloat(value));
        }

        return this;
    }

    bones(obj, isLeft) {
        for(const [bone, weight] of Object.entries(obj)) {
            if (isLeft) {
                this._physicsLeft?.setInvMass(bone, parseFloat(weight));
            } else {
                this._physicsRight?.setInvMass(bone, parseFloat(weight));
            }
        }

        return this;
    }

    animation(animation, isLeft) {
        const {
            name: name,
            mode: mode = "loop",
            seek_position: seek_position = 0
        } = animation ?? {};

        if (isLeft) {
            if (name !== undefined) {
                const bnbMode = bnb.AnimationMode[mode.toUpperCase()];
                this._meshInstanceLeft.animationChange(name, bnbMode);
            }

            // ms to ns:
            this._meshInstanceLeft.animationSeek(seek_position * 1000);
            this._meshInstanceLeft.animationPlay();
        } else {
            if (name !== undefined) {
                const bnbMode = bnb.AnimationMode[mode.toUpperCase()];
                this._meshInstanceRight.animationChange(name, bnbMode);
            }
    
            // ms to ns:
            this._meshInstanceRight.animationSeek(seek_position * 1000);
            this._meshInstanceRight.animationPlay();
        }

        return this;
    }

    bonesInMvSpace(param) {
        this._physicsLeft?.setBonesInMvSpace(param);
        this._physicsRight?.setBonesInMvSpace(param);
    }

    clear() {
        this.translation("0 0 0", false);
        this.translation("0 0 0", true);
        this.scale("1 1 1", false);
        this.scale("1 1 1", true);
        this.rotation("0 0 0", false);
        this.rotation("0 0 0", true);
        this._physicsLeft?.reset();
        this._physicsRight?.reset();
    }
}

exports = {
    Earrings
}
