var sHB = U((TKG, rHB) => {
    var C03 = neA(),
        BQ = Dv(),
        hi = YLA(),
        $03 = {
            left: "low",
            center: "centre",
            centre: "centre",
            right: "high"
        };

    function oHB(A) {
        let {
            raw: Q,
            density: B,
            limitInputPixels: G,
            ignoreIcc: Z,
            unlimited: Y,
            sequentialRead: J,
            failOn: X,
            failOnError: I,
            animated: W,
            page: K,
            pages: V,
            subifd: H
        } = A;
        return [Q, B, G, Z, Y, J, X, I, W, K, V, H].some(BQ.defined) ? {
            raw: Q,
            density: B,
            limitInputPixels: G,
            ignoreIcc: Z,
            unlimited: Y,
            sequentialRead: J,
            failOn: X,
            failOnError: I,
            animated: W,
            page: K,
            pages: V,
            subifd: H
        } : void 0
    }

    function U03(A, Q, B) {
        let G = {
            failOn: "warning",
            limitInputPixels: Math.pow(16383, 2),
            ignoreIcc: !1,
            unlimited: !1,
            sequentialRead: !0
        };
        if (BQ.string(A)) G.file = A;
        else if (BQ.buffer(A)) {
            if (A.length === 0) throw Error("Input Buffer is empty");
            G.buffer = A
        } else if (BQ.arrayBuffer(A)) {
            if (A.byteLength === 0) throw Error("Input bit Array is empty");
            G.buffer = Buffer.from(A, 0, A.byteLength)
        } else if (BQ.typedArray(A)) {
            if (A.length === 0) throw Error("Input Bit Array is empty");
            G.buffer = Buffer.from(A.buffer, A.byteOffset, A.byteLength)
        } else if (BQ.plainObject(A) && !BQ.defined(Q)) {
            if (Q = A, oHB(Q)) G.buffer = []
        } else if (!BQ.defined(A) && !BQ.defined(Q) && BQ.object(B) && B.allowStream) G.buffer = [];
        else throw Error(`Unsupported input '${A}' of type ${typeof A}${BQ.defined(Q)?` when also providing options of type ${typeof Q}`:""}`);
        if (BQ.object(Q)) {
            if (BQ.defined(Q.failOnError))
                if (BQ.bool(Q.failOnError)) G.failOn = Q.failOnError ? "warning" : "none";
                else throw BQ.invalidParameterError("failOnError", "boolean", Q.failOnError);
            if (BQ.defined(Q.failOn))
                if (BQ.string(Q.failOn) && BQ.inArray(Q.failOn, ["none", "truncated", "error", "warning"])) G.failOn = Q.failOn;
                else throw BQ.invalidParameterError("failOn", "one of: none, truncated, error, warning", Q.failOn);
            if (BQ.defined(Q.density))
                if (BQ.inRange(Q.density, 1, 1e5)) G.density = Q.density;
                else throw BQ.invalidParameterError("density", "number between 1 and 100000", Q.density);
            if (BQ.defined(Q.ignoreIcc))
                if (BQ.bool(Q.ignoreIcc)) G.ignoreIcc = Q.ignoreIcc;
                else throw BQ.invalidParameterError("ignoreIcc", "boolean", Q.ignoreIcc);
            if (BQ.defined(Q.limitInputPixels))
                if (BQ.bool(Q.limitInputPixels)) G.limitInputPixels = Q.limitInputPixels ? Math.pow(16383, 2) : 0;
                else if (BQ.integer(Q.limitInputPixels) && BQ.inRange(Q.limitInputPixels, 0, Number.MAX_SAFE_INTEGER)) G.limitInputPixels = Q.limitInputPixels;
            else throw BQ.invalidParameterError("limitInputPixels", "positive integer", Q.limitInputPixels);
            if (BQ.defined(Q.unlimited))
                if (BQ.bool(Q.unlimited)) G.unlimited = Q.unlimited;
                else throw BQ.invalidParameterError("unlimited", "boolean", Q.unlimited);
            if (BQ.defined(Q.sequentialRead))
                if (BQ.bool(Q.sequentialRead)) G.sequentialRead = Q.sequentialRead;
                else throw BQ.invalidParameterError("sequentialRead", "boolean", Q.sequentialRead);
            if (BQ.defined(Q.raw))
                if (BQ.object(Q.raw) && BQ.integer(Q.raw.width) && Q.raw.width > 0 && BQ.integer(Q.raw.height) && Q.raw.height > 0 && BQ.integer(Q.raw.channels) && BQ.inRange(Q.raw.channels, 1, 4)) switch (G.rawWidth = Q.raw.width, G.rawHeight = Q.raw.height, G.rawChannels = Q.raw.channels, G.rawPremultiplied = !!Q.raw.premultiplied, A.constructor) {
                    case Uint8Array:
                    case Uint8ClampedArray:
                        G.rawDepth = "uchar";
                        break;
                    case Int8Array:
                        G.rawDepth = "char";
                        break;
                    case Uint16Array:
                        G.rawDepth = "ushort";
                        break;
                    case Int16Array:
                        G.rawDepth = "short";
                        break;
                    case Uint32Array:
                        G.rawDepth = "uint";
                        break;
                    case Int32Array:
                        G.rawDepth = "int";
                        break;
                    case Float32Array:
                        G.rawDepth = "float";
                        break;
                    case Float64Array:
                        G.rawDepth = "double";
                        break;
                    default:
                        G.rawDepth = "uchar";
                        break
                } else throw Error("Expected width, height and channels for raw pixel input");
            if (BQ.defined(Q.animated))
                if (BQ.bool(Q.animated)) G.pages = Q.animated ? -1 : 1;
                else throw BQ.invalidParameterError("animated", "boolean", Q.animated);
            if (BQ.defined(Q.pages))
                if (BQ.integer(Q.pages) && BQ.inRange(Q.pages, -1, 1e5)) G.pages = Q.pages;
                else throw BQ.invalidParameterError("pages", "integer between -1 and 100000", Q.pages);
            if (BQ.defined(Q.page))
                if (BQ.integer(Q.page) && BQ.inRange(Q.page, 0, 1e5)) G.page = Q.page;
                else throw BQ.invalidParameterError("page", "integer between 0 and 100000", Q.page);
            if (BQ.defined(Q.level))
                if (BQ.integer(Q.level) && BQ.inRange(Q.level, 0, 256)) G.level = Q.level;
                else throw BQ.invalidParameterError("level", "integer between 0 and 256", Q.level);
            if (BQ.defined(Q.subifd))
                if (BQ.integer(Q.subifd) && BQ.inRange(Q.subifd, -1, 1e5)) G.subifd = Q.subifd;
                else throw BQ.invalidParameterError("subifd", "integer between -1 and 100000", Q.subifd);
            if (BQ.defined(Q.create))
                if (BQ.object(Q.create) && BQ.integer(Q.create.width) && Q.create.width > 0 && BQ.integer(Q.create.height) && Q.create.height > 0 && BQ.integer(Q.create.channels)) {
                    if (G.createWidth = Q.create.width, G.createHeight = Q.create.height, G.createChannels = Q.create.channels, BQ.defined(Q.create.noise)) {
                        if (!BQ.object(Q.create.noise)) throw Error("Expected noise to be an object");
                        if (!BQ.inArray(Q.create.noise.type, ["gaussian"])) throw Error("Only gaussian noise is supported at the moment");
                        if (!BQ.inRange(Q.create.channels, 1, 4)) throw BQ.invalidParameterError("create.channels", "number between 1 and 4", Q.create.channels);
                        if (G.createNoiseType = Q.create.noise.type, BQ.number(Q.create.noise.mean) && BQ.inRange(Q.create.noise.mean, 0, 1e4)) G.createNoiseMean = Q.create.noise.mean;
                        else throw BQ.invalidParameterError("create.noise.mean", "number between 0 and 10000", Q.create.noise.mean);
                        if (BQ.number(Q.create.noise.sigma) && BQ.inRange(Q.create.noise.sigma, 0, 1e4)) G.createNoiseSigma = Q.create.noise.sigma;
                        else throw BQ.invalidParameterError("create.noise.sigma", "number between 0 and 10000", Q.create.noise.sigma)
                    } else if (BQ.defined(Q.create.background)) {
                        if (!BQ.inRange(Q.create.channels, 3, 4)) throw BQ.invalidParameterError("create.channels", "number between 3 and 4", Q.create.channels);
                        let Z = C03(Q.create.background);
                        G.createBackground = [Z.red(), Z.green(), Z.blue(), Math.round(Z.alpha() * 255)]
                    } else throw Error("Expected valid noise or background to create a new input image");
                    delete G.buffer
                } else throw Error("Expected valid width, height and channels to create a new input image");
            if (BQ.defined(Q.text))
                if (BQ.object(Q.text) && BQ.string(Q.text.text)) {
                    if (G.textValue = Q.text.text, BQ.defined(Q.text.height) && BQ.defined(Q.text.dpi)) throw Error("Expected only one of dpi or height");
                    if (BQ.defined(Q.text.font))
                        if (BQ.string(Q.text.font)) G.textFont = Q.text.font;
                        else throw BQ.invalidParameterError("text.font", "string", Q.text.font);
                    if (BQ.defined(Q.text.fontfile))
                        if (BQ.string(Q.text.fontfile)) G.textFontfile = Q.text.fontfile;
                        else throw BQ.invalidParameterError("text.fontfile", "string", Q.text.fontfile);
                    if (BQ.defined(Q.text.width))
                        if (BQ.integer(Q.text.width) && Q.text.width > 0) G.textWidth = Q.text.width;
                        else throw BQ.invalidParameterError("text.width", "positive integer", Q.text.width);
                    if (BQ.defined(Q.text.height))
                        if (BQ.integer(Q.text.height) && Q.text.height > 0) G.textHeight = Q.text.height;
                        else throw BQ.invalidParameterError("text.height", "positive integer", Q.text.height);
                    if (BQ.defined(Q.text.align))
                        if (BQ.string(Q.text.align) && BQ.string(this.constructor.align[Q.text.align])) G.textAlign = this.constructor.align[Q.text.align];
                        else throw BQ.invalidParameterError("text.align", "valid alignment", Q.text.align);
                    if (BQ.defined(Q.text.justify))
                        if (BQ.bool(Q.text.justify)) G.textJustify = Q.text.justify;
                        else throw BQ.invalidParameterError("text.justify", "boolean", Q.text.justify);
                    if (BQ.defined(Q.text.dpi))
                        if (BQ.integer(Q.text.dpi) && BQ.inRange(Q.text.dpi, 1, 1e6)) G.textDpi = Q.text.dpi;
                        else throw BQ.invalidParameterError("text.dpi", "integer between 1 and 1000000", Q.text.dpi);
                    if (BQ.defined(Q.text.rgba))
                        if (BQ.bool(Q.text.rgba)) G.textRgba = Q.text.rgba;
                        else throw BQ.invalidParameterError("text.rgba", "bool", Q.text.rgba);
                    if (BQ.defined(Q.text.spacing))
                        if (BQ.integer(Q.text.spacing) && BQ.inRange(Q.text.spacing, -1e6, 1e6)) G.textSpacing = Q.text.spacing;
                        else throw BQ.invalidParameterError("text.spacing", "integer between -1000000 and 1000000", Q.text.spacing);
                    if (BQ.defined(Q.text.wrap))
                        if (BQ.string(Q.text.wrap) && BQ.inArray(Q.text.wrap, ["word", "char", "word-char", "none"])) G.textWrap = Q.text.wrap;
                        else throw BQ.invalidParameterError("text.wrap", "one of: word, char, word-char, none", Q.text.wrap);
                    delete G.buffer
                } else throw Error("Expected a valid string to create an image with text.")
        } else if (BQ.defined(Q)) throw Error("Invalid input options " + Q);
        return G
    }

    function w03(A, Q, B) {
        if (Array.isArray(this.options.input.buffer))
            if (BQ.buffer(A)) {
                if (this.options.input.buffer.length === 0) this.on("finish", () => {
                    this.streamInFinished = !0
                });
                this.options.input.buffer.push(A), B()
            } else B(Error("Non-Buffer data on Writable Stream"));
        else B(Error("Unexpected data on Writable Stream"))
    }

    function q03() {
        if (this._isStreamInput()) this.options.input.buffer = Buffer.concat(this.options.input.buffer)
    }

    function N03() {
        return Array.isArray(this.options.input.buffer)
    }

    function L03(A) {
        let Q = Error();
        if (BQ.fn(A)) {
            if (this._isStreamInput()) this.on("finish", () => {
                this._flattenBufferIn(), hi.metadata(this.options, (B, G) => {
                    if (B) A(BQ.nativeError(B, Q));
                    else A(null, G)
                })
            });
            else hi.metadata(this.options, (B, G) => {
                if (B) A(BQ.nativeError(B, Q));
                else A(null, G)
            });
            return this
        } else if (this._isStreamInput()) return new Promise((B, G) => {
            let Z = () => {
                this._flattenBufferIn(), hi.metadata(this.options, (Y, J) => {
                    if (Y) G(BQ.nativeError(Y, Q));
                    else B(J)
                })
            };
            if (this.writableFinished) Z();
            else this.once("finish", Z)
        });
        else return new Promise((B, G) => {
            hi.metadata(this.options, (Z, Y) => {
                if (Z) G(BQ.nativeError(Z, Q));
                else B(Y)
            })
        })
    }

    function O03(A) {
        let Q = Error();
        if (BQ.fn(A)) {
            if (this._isStreamInput()) this.on("finish", () => {
                this._flattenBufferIn(), hi.stats(this.options, (B, G) => {
                    if (B) A(BQ.nativeError(B, Q));
                    else A(null, G)
                })
            });
            else hi.stats(this.options, (B, G) => {
                if (B) A(BQ.nativeError(B, Q));
                else A(null, G)
            });
            return this
        } else if (this._isStreamInput()) return new Promise((B, G) => {
            this.on("finish", function() {
                this._flattenBufferIn(), hi.stats(this.options, (Z, Y) => {
                    if (Z) G(BQ.nativeError(Z, Q));
                    else B(Y)
                })
            })
        });
        else return new Promise((B, G) => {
            hi.stats(this.options, (Z, Y) => {
                if (Z) G(BQ.nativeError(Z, Q));
                else B(Y)
            })
        })
    }
    rHB.exports = function(A) {
        Object.assign(A.prototype, {
            _inputOptionsFromObject: oHB,
            _createInputDescriptor: U03,
            _write: w03,
            _flattenBufferIn: q03,
            _isStreamInput: N03,
            metadata: L03,
            stats: O03
        }), A.align = $03
    }
});
