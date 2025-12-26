var IDB = U((xKG, XDB) => {
    var x03 = neA(),
        T0 = Dv(),
        JDB = {
            integer: "integer",
            float: "float",
            approximate: "approximate"
        };

    function y03(A, Q) {
        if (this.options.useExifOrientation || this.options.angle || this.options.rotationAngle) this.options.debuglog("ignoring previous rotate options");
        if (!T0.defined(A)) this.options.useExifOrientation = !0;
        else if (T0.integer(A) && !(A % 90)) this.options.angle = A;
        else if (T0.number(A)) {
            if (this.options.rotationAngle = A, T0.object(Q) && Q.background) {
                let B = x03(Q.background);
                this.options.rotationBackground = [B.red(), B.green(), B.blue(), Math.round(B.alpha() * 255)]
            }
        } else throw T0.invalidParameterError("angle", "numeric", A);
        return this
    }

    function v03(A) {
        return this.options.flip = T0.bool(A) ? A : !0, this
    }

    function k03(A) {
        return this.options.flop = T0.bool(A) ? A : !0, this
    }

    function b03(A, Q) {
        let B = [].concat(...A);
        if (B.length === 4 && B.every(T0.number)) this.options.affineMatrix = B;
        else throw T0.invalidParameterError("matrix", "1x4 or 2x2 array", A);
        if (T0.defined(Q))
            if (T0.object(Q)) {
                if (this._setBackgroundColourOption("affineBackground", Q.background), T0.defined(Q.idx))
                    if (T0.number(Q.idx)) this.options.affineIdx = Q.idx;
                    else throw T0.invalidParameterError("options.idx", "number", Q.idx);
                if (T0.defined(Q.idy))
                    if (T0.number(Q.idy)) this.options.affineIdy = Q.idy;
                    else throw T0.invalidParameterError("options.idy", "number", Q.idy);
                if (T0.defined(Q.odx))
                    if (T0.number(Q.odx)) this.options.affineOdx = Q.odx;
                    else throw T0.invalidParameterError("options.odx", "number", Q.odx);
                if (T0.defined(Q.ody))
                    if (T0.number(Q.ody)) this.options.affineOdy = Q.ody;
                    else throw T0.invalidParameterError("options.ody", "number", Q.ody);
                if (T0.defined(Q.interpolator))
                    if (T0.inArray(Q.interpolator, Object.values(this.constructor.interpolators))) this.options.affineInterpolator = Q.interpolator;
                    else throw T0.invalidParameterError("options.interpolator", "valid interpolator name", Q.interpolator)
            } else throw T0.invalidParameterError("options", "object", Q);
        return this
    }

    function f03(A, Q, B) {
        if (!T0.defined(A)) this.options.sharpenSigma = -1;
        else if (T0.bool(A)) this.options.sharpenSigma = A ? -1 : 0;
        else if (T0.number(A) && T0.inRange(A, 0.01, 1e4)) {
            if (this.options.sharpenSigma = A, T0.defined(Q))
                if (T0.number(Q) && T0.inRange(Q, 0, 1e4)) this.options.sharpenM1 = Q;
                else throw T0.invalidParameterError("flat", "number between 0 and 10000", Q);
            if (T0.defined(B))
                if (T0.number(B) && T0.inRange(B, 0, 1e4)) this.options.sharpenM2 = B;
                else throw T0.invalidParameterError("jagged", "number between 0 and 10000", B)
        } else if (T0.plainObject(A)) {
            if (T0.number(A.sigma) && T0.inRange(A.sigma, 0.000001, 10)) this.options.sharpenSigma = A.sigma;
            else throw T0.invalidParameterError("options.sigma", "number between 0.000001 and 10", A.sigma);
            if (T0.defined(A.m1))
                if (T0.number(A.m1) && T0.inRange(A.m1, 0, 1e6)) this.options.sharpenM1 = A.m1;
                else throw T0.invalidParameterError("options.m1", "number between 0 and 1000000", A.m1);
            if (T0.defined(A.m2))
                if (T0.number(A.m2) && T0.inRange(A.m2, 0, 1e6)) this.options.sharpenM2 = A.m2;
                else throw T0.invalidParameterError("options.m2", "number between 0 and 1000000", A.m2);
            if (T0.defined(A.x1))
                if (T0.number(A.x1) && T0.inRange(A.x1, 0, 1e6)) this.options.sharpenX1 = A.x1;
                else throw T0.invalidParameterError("options.x1", "number between 0 and 1000000", A.x1);
            if (T0.defined(A.y2))
                if (T0.number(A.y2) && T0.inRange(A.y2, 0, 1e6)) this.options.sharpenY2 = A.y2;
                else throw T0.invalidParameterError("options.y2", "number between 0 and 1000000", A.y2);
            if (T0.defined(A.y3))
                if (T0.number(A.y3) && T0.inRange(A.y3, 0, 1e6)) this.options.sharpenY3 = A.y3;
                else throw T0.invalidParameterError("options.y3", "number between 0 and 1000000", A.y3)
        } else throw T0.invalidParameterError("sigma", "number between 0.01 and 10000", A);
        return this
    }

    function h03(A) {
        if (!T0.defined(A)) this.options.medianSize = 3;
        else if (T0.integer(A) && T0.inRange(A, 1, 1000)) this.options.medianSize = A;
        else throw T0.invalidParameterError("size", "integer between 1 and 1000", A);
        return this
    }

    function g03(A) {
        let Q;
        if (T0.number(A)) Q = A;
        else if (T0.plainObject(A)) {
            if (!T0.number(A.sigma)) throw T0.invalidParameterError("options.sigma", "number between 0.3 and 1000", Q);
            if (Q = A.sigma, "precision" in A)
                if (T0.string(JDB[A.precision])) this.options.precision = JDB[A.precision];
                else throw T0.invalidParameterError("precision", "one of: integer, float, approximate", A.precision);
            if ("minAmplitude" in A)
                if (T0.number(A.minAmplitude) && T0.inRange(A.minAmplitude, 0.001, 1)) this.options.minAmpl = A.minAmplitude;
                else throw T0.invalidParameterError("minAmplitude", "number between 0.001 and 1", A.minAmplitude)
        }
        if (!T0.defined(A)) this.options.blurSigma = -1;
        else if (T0.bool(A)) this.options.blurSigma = A ? -1 : 0;
        else if (T0.number(Q) && T0.inRange(Q, 0.3, 1000)) this.options.blurSigma = Q;
        else throw T0.invalidParameterError("sigma", "number between 0.3 and 1000", Q);
        return this
    }

    function u03(A) {
        if (this.options.flatten = T0.bool(A) ? A : !0, T0.object(A)) this._setBackgroundColourOption("flattenBackground", A.background);
        return this
    }

    function m03() {
        return this.options.unflatten = !0, this
    }

    function d03(A, Q) {
        if (!T0.defined(A)) this.options.gamma = 2.2;
        else if (T0.number(A) && T0.inRange(A, 1, 3)) this.options.gamma = A;
        else throw T0.invalidParameterError("gamma", "number between 1.0 and 3.0", A);
        if (!T0.defined(Q)) this.options.gammaOut = this.options.gamma;
        else if (T0.number(Q) && T0.inRange(Q, 1, 3)) this.options.gammaOut = Q;
        else throw T0.invalidParameterError("gammaOut", "number between 1.0 and 3.0", Q);
        return this
    }

    function p03(A) {
        if (this.options.negate = T0.bool(A) ? A : !0, T0.plainObject(A) && "alpha" in A)
            if (!T0.bool(A.alpha)) throw T0.invalidParameterError("alpha", "should be boolean value", A.alpha);
            else this.options.negateAlpha = A.alpha;
        return this
    }

    function c03(A) {
        if (T0.plainObject(A)) {
            if (T0.defined(A.lower))
                if (T0.number(A.lower) && T0.inRange(A.lower, 0, 99)) this.options.normaliseLower = A.lower;
                else throw T0.invalidParameterError("lower", "number between 0 and 99", A.lower);
            if (T0.defined(A.upper))
                if (T0.number(A.upper) && T0.inRange(A.upper, 1, 100)) this.options.normaliseUpper = A.upper;
                else throw T0.invalidParameterError("upper", "number between 1 and 100", A.upper)
        }
        if (this.options.normaliseLower >= this.options.normaliseUpper) throw T0.invalidParameterError("range", "lower to be less than upper", `${this.options.normaliseLower} >= ${this.options.normaliseUpper}`);
        return this.options.normalise = !0, this
    }

    function l03(A) {
        return this.normalise(A)
    }

    function i03(A) {
        if (T0.plainObject(A)) {
            if (T0.integer(A.width) && A.width > 0) this.options.claheWidth = A.width;
            else throw T0.invalidParameterError("width", "integer greater than zero", A.width);
            if (T0.integer(A.height) && A.height > 0) this.options.claheHeight = A.height;
            else throw T0.invalidParameterError("height", "integer greater than zero", A.height);
            if (T0.defined(A.maxSlope))
                if (T0.integer(A.maxSlope) && T0.inRange(A.maxSlope, 0, 100)) this.options.claheMaxSlope = A.maxSlope;
                else throw T0.invalidParameterError("maxSlope", "integer between 0 and 100", A.maxSlope)
        } else throw T0.invalidParameterError("options", "plain object", A);
        return this
    }

    function n03(A) {
        if (!T0.object(A) || !Array.isArray(A.kernel) || !T0.integer(A.width) || !T0.integer(A.height) || !T0.inRange(A.width, 3, 1001) || !T0.inRange(A.height, 3, 1001) || A.height * A.width !== A.kernel.length) throw Error("Invalid convolution kernel");
        if (!T0.integer(A.scale)) A.scale = A.kernel.reduce(function(Q, B) {
            return Q + B
        }, 0);
        if (A.scale < 1) A.scale = 1;
        if (!T0.integer(A.offset)) A.offset = 0;
        return this.options.convKernel = A, this
    }

    function a03(A, Q) {
        if (!T0.defined(A)) this.options.threshold = 128;
        else if (T0.bool(A)) this.options.threshold = A ? 128 : 0;
        else if (T0.integer(A) && T0.inRange(A, 0, 255)) this.options.threshold = A;
        else throw T0.invalidParameterError("threshold", "integer between 0 and 255", A);
        if (!T0.object(Q) || Q.greyscale === !0 || Q.grayscale === !0) this.options.thresholdGrayscale = !0;
        else this.options.thresholdGrayscale = !1;
        return this
    }

    function o03(A, Q, B) {
        if (this.options.boolean = this._createInputDescriptor(A, B), T0.string(Q) && T0.inArray(Q, ["and", "or", "eor"])) this.options.booleanOp = Q;
        else throw T0.invalidParameterError("operator", "one of: and, or, eor", Q);
        return this
    }

    function r03(A, Q) {
        if (!T0.defined(A) && T0.number(Q)) A = 1;
        else if (T0.number(A) && !T0.defined(Q)) Q = 0;
        if (!T0.defined(A)) this.options.linearA = [];
        else if (T0.number(A)) this.options.linearA = [A];
        else if (Array.isArray(A) && A.length && A.every(T0.number)) this.options.linearA = A;
        else throw T0.invalidParameterError("a", "number or array of numbers", A);
        if (!T0.defined(Q)) this.options.linearB = [];
        else if (T0.number(Q)) this.options.linearB = [Q];
        else if (Array.isArray(Q) && Q.length && Q.every(T0.number)) this.options.linearB = Q;
        else throw T0.invalidParameterError("b", "number or array of numbers", Q);
        if (this.options.linearA.length !== this.options.linearB.length) throw Error("Expected a and b to be arrays of the same length");
        return this
    }

    function s03(A) {
        if (!Array.isArray(A)) throw T0.invalidParameterError("inputMatrix", "array", A);
        if (A.length !== 3 && A.length !== 4) throw T0.invalidParameterError("inputMatrix", "3x3 or 4x4 array", A.length);
        let Q = A.flat().map(Number);
        if (Q.length !== 9 && Q.length !== 16) throw T0.invalidParameterError("inputMatrix", "cardinality of 9 or 16", Q.length);
        return this.options.recombMatrix = Q, this
    }

    function t03(A) {
        if (!T0.plainObject(A)) throw T0.invalidParameterError("options", "plain object", A);
        if ("brightness" in A)
            if (T0.number(A.brightness) && A.brightness >= 0) this.options.brightness = A.brightness;
            else throw T0.invalidParameterError("brightness", "number above zero", A.brightness);
        if ("saturation" in A)
            if (T0.number(A.saturation) && A.saturation >= 0) this.options.saturation = A.saturation;
            else throw T0.invalidParameterError("saturation", "number above zero", A.saturation);
        if ("hue" in A)
            if (T0.integer(A.hue)) this.options.hue = A.hue % 360;
            else throw T0.invalidParameterError("hue", "number", A.hue);
        if ("lightness" in A)
            if (T0.number(A.lightness)) this.options.lightness = A.lightness;
            else throw T0.invalidParameterError("lightness", "number", A.lightness);
        return this
    }
    XDB.exports = function(A) {
        Object.assign(A.prototype, {
            rotate: y03,
            flip: v03,
            flop: k03,
            affine: b03,
            sharpen: f03,
            median: h03,
            blur: g03,
            flatten: u03,
            unflatten: m03,
            gamma: d03,
            negate: p03,
            normalise: c03,
            normalize: l03,
            clahe: i03,
            convolve: n03,
            threshold: a03,
            boolean: o03,
            linear: r03,
            recomb: s03,
            modulate: t03
        })
    }
});
