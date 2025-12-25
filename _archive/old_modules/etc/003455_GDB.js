var GDB = U((PKG, BDB) => {
    var N9 = Dv(),
        eHB = {
            center: 0,
            centre: 0,
            north: 1,
            east: 2,
            south: 3,
            west: 4,
            northeast: 5,
            southeast: 6,
            southwest: 7,
            northwest: 8
        },
        ADB = {
            top: 1,
            right: 2,
            bottom: 3,
            left: 4,
            "right top": 5,
            "right bottom": 6,
            "left bottom": 7,
            "left top": 8
        },
        tHB = {
            background: "background",
            copy: "copy",
            repeat: "repeat",
            mirror: "mirror"
        },
        QDB = {
            entropy: 16,
            attention: 17
        },
        zi1 = {
            nearest: "nearest",
            linear: "linear",
            cubic: "cubic",
            mitchell: "mitchell",
            lanczos2: "lanczos2",
            lanczos3: "lanczos3"
        },
        M03 = {
            contain: "contain",
            cover: "cover",
            fill: "fill",
            inside: "inside",
            outside: "outside"
        },
        R03 = {
            contain: "embed",
            cover: "crop",
            fill: "ignore_aspect",
            inside: "max",
            outside: "min"
        };

    function Ci1(A) {
        return A.angle % 360 !== 0 || A.useExifOrientation === !0 || A.rotationAngle !== 0
    }

    function aeA(A) {
        return A.width !== -1 || A.height !== -1
    }

    function _03(A, Q, B) {
        if (aeA(this.options)) this.options.debuglog("ignoring previous resize options");
        if (this.options.widthPost !== -1) this.options.debuglog("operation order will be: extract, resize, extract");
        if (N9.defined(A))
            if (N9.object(A) && !N9.defined(B)) B = A;
            else if (N9.integer(A) && A > 0) this.options.width = A;
        else throw N9.invalidParameterError("width", "positive integer", A);
        else this.options.width = -1;
        if (N9.defined(Q))
            if (N9.integer(Q) && Q > 0) this.options.height = Q;
            else throw N9.invalidParameterError("height", "positive integer", Q);
        else this.options.height = -1;
        if (N9.object(B)) {
            if (N9.defined(B.width))
                if (N9.integer(B.width) && B.width > 0) this.options.width = B.width;
                else throw N9.invalidParameterError("width", "positive integer", B.width);
            if (N9.defined(B.height))
                if (N9.integer(B.height) && B.height > 0) this.options.height = B.height;
                else throw N9.invalidParameterError("height", "positive integer", B.height);
            if (N9.defined(B.fit)) {
                let G = R03[B.fit];
                if (N9.string(G)) this.options.canvas = G;
                else throw N9.invalidParameterError("fit", "valid fit", B.fit)
            }
            if (N9.defined(B.position)) {
                let G = N9.integer(B.position) ? B.position : QDB[B.position] || ADB[B.position] || eHB[B.position];
                if (N9.integer(G) && (N9.inRange(G, 0, 8) || N9.inRange(G, 16, 17))) this.options.position = G;
                else throw N9.invalidParameterError("position", "valid position/gravity/strategy", B.position)
            }
            if (this._setBackgroundColourOption("resizeBackground", B.background), N9.defined(B.kernel))
                if (N9.string(zi1[B.kernel])) this.options.kernel = zi1[B.kernel];
                else throw N9.invalidParameterError("kernel", "valid kernel name", B.kernel);
            if (N9.defined(B.withoutEnlargement)) this._setBooleanOption("withoutEnlargement", B.withoutEnlargement);
            if (N9.defined(B.withoutReduction)) this._setBooleanOption("withoutReduction", B.withoutReduction);
            if (N9.defined(B.fastShrinkOnLoad)) this._setBooleanOption("fastShrinkOnLoad", B.fastShrinkOnLoad)
        }
        if (Ci1(this.options) && aeA(this.options)) this.options.rotateBeforePreExtract = !0;
        return this
    }

    function j03(A) {
        if (N9.integer(A) && A > 0) this.options.extendTop = A, this.options.extendBottom = A, this.options.extendLeft = A, this.options.extendRight = A;
        else if (N9.object(A)) {
            if (N9.defined(A.top))
                if (N9.integer(A.top) && A.top >= 0) this.options.extendTop = A.top;
                else throw N9.invalidParameterError("top", "positive integer", A.top);
            if (N9.defined(A.bottom))
                if (N9.integer(A.bottom) && A.bottom >= 0) this.options.extendBottom = A.bottom;
                else throw N9.invalidParameterError("bottom", "positive integer", A.bottom);
            if (N9.defined(A.left))
                if (N9.integer(A.left) && A.left >= 0) this.options.extendLeft = A.left;
                else throw N9.invalidParameterError("left", "positive integer", A.left);
            if (N9.defined(A.right))
                if (N9.integer(A.right) && A.right >= 0) this.options.extendRight = A.right;
                else throw N9.invalidParameterError("right", "positive integer", A.right);
            if (this._setBackgroundColourOption("extendBackground", A.background), N9.defined(A.extendWith))
                if (N9.string(tHB[A.extendWith])) this.options.extendWith = tHB[A.extendWith];
                else throw N9.invalidParameterError("extendWith", "one of: background, copy, repeat, mirror", A.extendWith)
        } else throw N9.invalidParameterError("extend", "integer or object", A);
        return this
    }

    function T03(A) {
        let Q = aeA(this.options) || this.options.widthPre !== -1 ? "Post" : "Pre";
        if (this.options[`width${Q}`] !== -1) this.options.debuglog("ignoring previous extract options");
        if (["left", "top", "width", "height"].forEach(function(B) {
                let G = A[B];
                if (N9.integer(G) && G >= 0) this.options[B + (B === "left" || B === "top" ? "Offset" : "") + Q] = G;
                else throw N9.invalidParameterError(B, "integer", G)
            }, this), Ci1(this.options) && !aeA(this.options)) {
            if (this.options.widthPre === -1 || this.options.widthPost === -1) this.options.rotateBeforePreExtract = !0
        }
        return this
    }

    function P03(A) {
        if (this.options.trimThreshold = 10, N9.defined(A))
            if (N9.object(A)) {
                if (N9.defined(A.background)) this._setBackgroundColourOption("trimBackground", A.background);
                if (N9.defined(A.threshold))
                    if (N9.number(A.threshold) && A.threshold >= 0) this.options.trimThreshold = A.threshold;
                    else throw N9.invalidParameterError("threshold", "positive number", A.threshold);
                if (N9.defined(A.lineArt)) this._setBooleanOption("trimLineArt", A.lineArt)
            } else throw N9.invalidParameterError("trim", "object", A);
        if (Ci1(this.options)) this.options.rotateBeforePreExtract = !0;
        return this
    }
    BDB.exports = function(A) {
        Object.assign(A.prototype, {
            resize: _03,
            extend: j03,
            extract: T03,
            trim: P03
        }), A.gravity = eHB, A.strategy = QDB, A.kernel = zi1, A.fit = M03, A.position = ADB
    }
});
