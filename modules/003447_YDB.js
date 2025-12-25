var YDB = U((SKG, ZDB) => {
    var VZ = Dv(),
        $i1 = {
            clear: "clear",
            source: "source",
            over: "over",
            in: "in",
            out: "out",
            atop: "atop",
            dest: "dest",
            "dest-over": "dest-over",
            "dest-in": "dest-in",
            "dest-out": "dest-out",
            "dest-atop": "dest-atop",
            xor: "xor",
            add: "add",
            saturate: "saturate",
            multiply: "multiply",
            screen: "screen",
            overlay: "overlay",
            darken: "darken",
            lighten: "lighten",
            "colour-dodge": "colour-dodge",
            "color-dodge": "colour-dodge",
            "colour-burn": "colour-burn",
            "color-burn": "colour-burn",
            "hard-light": "hard-light",
            "soft-light": "soft-light",
            difference: "difference",
            exclusion: "exclusion"
        };

    function S03(A) {
        if (!Array.isArray(A)) throw VZ.invalidParameterError("images to composite", "array", A);
        return this.options.composite = A.map((Q) => {
            if (!VZ.object(Q)) throw VZ.invalidParameterError("image to composite", "object", Q);
            let B = this._inputOptionsFromObject(Q),
                G = {
                    input: this._createInputDescriptor(Q.input, B, {
                        allowStream: !1
                    }),
                    blend: "over",
                    tile: !1,
                    left: 0,
                    top: 0,
                    hasOffset: !1,
                    gravity: 0,
                    premultiplied: !1
                };
            if (VZ.defined(Q.blend))
                if (VZ.string($i1[Q.blend])) G.blend = $i1[Q.blend];
                else throw VZ.invalidParameterError("blend", "valid blend name", Q.blend);
            if (VZ.defined(Q.tile))
                if (VZ.bool(Q.tile)) G.tile = Q.tile;
                else throw VZ.invalidParameterError("tile", "boolean", Q.tile);
            if (VZ.defined(Q.left))
                if (VZ.integer(Q.left)) G.left = Q.left;
                else throw VZ.invalidParameterError("left", "integer", Q.left);
            if (VZ.defined(Q.top))
                if (VZ.integer(Q.top)) G.top = Q.top;
                else throw VZ.invalidParameterError("top", "integer", Q.top);
            if (VZ.defined(Q.top) !== VZ.defined(Q.left)) throw Error("Expected both left and top to be set");
            else G.hasOffset = VZ.integer(Q.top) && VZ.integer(Q.left);
            if (VZ.defined(Q.gravity))
                if (VZ.integer(Q.gravity) && VZ.inRange(Q.gravity, 0, 8)) G.gravity = Q.gravity;
                else if (VZ.string(Q.gravity) && VZ.integer(this.constructor.gravity[Q.gravity])) G.gravity = this.constructor.gravity[Q.gravity];
            else throw VZ.invalidParameterError("gravity", "valid gravity", Q.gravity);
            if (VZ.defined(Q.premultiplied))
                if (VZ.bool(Q.premultiplied)) G.premultiplied = Q.premultiplied;
                else throw VZ.invalidParameterError("premultiplied", "boolean", Q.premultiplied);
            return G
        }), this
    }
    ZDB.exports = function(A) {
        A.prototype.composite = S03, A.blend = $i1
    }
});
