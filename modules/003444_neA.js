var neA = U((jKG, aHB) => {
    var vYA = mHB(),
        jN = Di1(),
        nHB = ["keyword", "gray", "hex"],
        Fi1 = {};
    for (let A of Object.keys(jN)) Fi1[[...jN[A].labels].sort().join("")] = A;
    var ieA = {};

    function fH(A, Q) {
        if (!(this instanceof fH)) return new fH(A, Q);
        if (Q && Q in nHB) Q = null;
        if (Q && !(Q in jN)) throw Error("Unknown model: " + Q);
        let B, G;
        if (A == null) this.model = "rgb", this.color = [0, 0, 0], this.valpha = 1;
        else if (A instanceof fH) this.model = A.model, this.color = [...A.color], this.valpha = A.valpha;
        else if (typeof A === "string") {
            let Z = vYA.get(A);
            if (Z === null) throw Error("Unable to parse color from string: " + A);
            this.model = Z.model, G = jN[this.model].channels, this.color = Z.value.slice(0, G), this.valpha = typeof Z.value[G] === "number" ? Z.value[G] : 1
        } else if (A.length > 0) {
            this.model = Q || "rgb", G = jN[this.model].channels;
            let Z = Array.prototype.slice.call(A, 0, G);
            this.color = Ei1(Z, G), this.valpha = typeof A[G] === "number" ? A[G] : 1
        } else if (typeof A === "number") this.model = "rgb", this.color = [A >> 16 & 255, A >> 8 & 255, A & 255], this.valpha = 1;
        else {
            this.valpha = 1;
            let Z = Object.keys(A);
            if ("alpha" in A) Z.splice(Z.indexOf("alpha"), 1), this.valpha = typeof A.alpha === "number" ? A.alpha : 0;
            let Y = Z.sort().join("");
            if (!(Y in Fi1)) throw Error("Unable to parse color from object: " + JSON.stringify(A));
            this.model = Fi1[Y];
            let {
                labels: J
            } = jN[this.model], X = [];
            for (B = 0; B < J.length; B++) X.push(A[J[B]]);
            this.color = Ei1(X)
        }
        if (ieA[this.model]) {
            G = jN[this.model].channels;
            for (B = 0; B < G; B++) {
                let Z = ieA[this.model][B];
                if (Z) this.color[B] = Z(this.color[B])
            }
        }
        if (this.valpha = Math.max(0, Math.min(1, this.valpha)), Object.freeze) Object.freeze(this)
    }
    fH.prototype = {
        toString() {
            return this.string()
        },
        toJSON() {
            return this[this.model]()
        },
        string(A) {
            let Q = this.model in vYA.to ? this : this.rgb();
            Q = Q.round(typeof A === "number" ? A : 1);
            let B = Q.valpha === 1 ? Q.color : [...Q.color, this.valpha];
            return vYA.to[Q.model](B)
        },
        percentString(A) {
            let Q = this.rgb().round(typeof A === "number" ? A : 1),
                B = Q.valpha === 1 ? Q.color : [...Q.color, this.valpha];
            return vYA.to.rgb.percent(B)
        },
        array() {
            return this.valpha === 1 ? [...this.color] : [...this.color, this.valpha]
        },
        object() {
            let A = {},
                {
                    channels: Q
                } = jN[this.model],
                {
                    labels: B
                } = jN[this.model];
            for (let G = 0; G < Q; G++) A[B[G]] = this.color[G];
            if (this.valpha !== 1) A.alpha = this.valpha;
            return A
        },
        unitArray() {
            let A = this.rgb().color;
            if (A[0] /= 255, A[1] /= 255, A[2] /= 255, this.valpha !== 1) A.push(this.valpha);
            return A
        },
        unitObject() {
            let A = this.rgb().object();
            if (A.r /= 255, A.g /= 255, A.b /= 255, this.valpha !== 1) A.alpha = this.valpha;
            return A
        },
        round(A) {
            return A = Math.max(A || 0, 0), new fH([...this.color.map(E03(A)), this.valpha], this.model)
        },
        alpha(A) {
            if (A !== void 0) return new fH([...this.color, Math.max(0, Math.min(1, A))], this.model);
            return this.valpha
        },
        red: WI("rgb", 0, $V(255)),
        green: WI("rgb", 1, $V(255)),
        blue: WI("rgb", 2, $V(255)),
        hue: WI(["hsl", "hsv", "hsl", "hwb", "hcg"], 0, (A) => (A % 360 + 360) % 360),
        saturationl: WI("hsl", 1, $V(100)),
        lightness: WI("hsl", 2, $V(100)),
        saturationv: WI("hsv", 1, $V(100)),
        value: WI("hsv", 2, $V(100)),
        chroma: WI("hcg", 1, $V(100)),
        gray: WI("hcg", 2, $V(100)),
        white: WI("hwb", 1, $V(100)),
        wblack: WI("hwb", 2, $V(100)),
        cyan: WI("cmyk", 0, $V(100)),
        magenta: WI("cmyk", 1, $V(100)),
        yellow: WI("cmyk", 2, $V(100)),
        black: WI("cmyk", 3, $V(100)),
        x: WI("xyz", 0, $V(95.047)),
        y: WI("xyz", 1, $V(100)),
        z: WI("xyz", 2, $V(108.833)),
        l: WI("lab", 0, $V(100)),
        a: WI("lab", 1),
        b: WI("lab", 2),
        keyword(A) {
            if (A !== void 0) return new fH(A);
            return jN[this.model].keyword(this.color)
        },
        hex(A) {
            if (A !== void 0) return new fH(A);
            return vYA.to.hex(this.rgb().round().color)
        },
        hexa(A) {
            if (A !== void 0) return new fH(A);
            let Q = this.rgb().round().color,
                B = Math.round(this.valpha * 255).toString(16).toUpperCase();
            if (B.length === 1) B = "0" + B;
            return vYA.to.hex(Q) + B
        },
        rgbNumber() {
            let A = this.rgb().color;
            return (A[0] & 255) << 16 | (A[1] & 255) << 8 | A[2] & 255
        },
        luminosity() {
            let A = this.rgb().color,
                Q = [];
            for (let [B, G] of A.entries()) {
                let Z = G / 255;
                Q[B] = Z <= 0.04045 ? Z / 12.92 : ((Z + 0.055) / 1.055) ** 2.4
            }
            return 0.2126 * Q[0] + 0.7152 * Q[1] + 0.0722 * Q[2]
        },
        contrast(A) {
            let Q = this.luminosity(),
                B = A.luminosity();
            if (Q > B) return (Q + 0.05) / (B + 0.05);
            return (B + 0.05) / (Q + 0.05)
        },
        level(A) {
            let Q = this.contrast(A);
            if (Q >= 7) return "AAA";
            return Q >= 4.5 ? "AA" : ""
        },
        isDark() {
            let A = this.rgb().color;
            return (A[0] * 2126 + A[1] * 7152 + A[2] * 722) / 1e4 < 128
        },
        isLight() {
            return !this.isDark()
        },
        negate() {
            let A = this.rgb();
            for (let Q = 0; Q < 3; Q++) A.color[Q] = 255 - A.color[Q];
            return A
        },
        lighten(A) {
            let Q = this.hsl();
            return Q.color[2] += Q.color[2] * A, Q
        },
        darken(A) {
            let Q = this.hsl();
            return Q.color[2] -= Q.color[2] * A, Q
        },
        saturate(A) {
            let Q = this.hsl();
            return Q.color[1] += Q.color[1] * A, Q
        },
        desaturate(A) {
            let Q = this.hsl();
            return Q.color[1] -= Q.color[1] * A, Q
        },
        whiten(A) {
            let Q = this.hwb();
            return Q.color[1] += Q.color[1] * A, Q
        },
        blacken(A) {
            let Q = this.hwb();
            return Q.color[2] += Q.color[2] * A, Q
        },
        grayscale() {
            let A = this.rgb().color,
                Q = A[0] * 0.3 + A[1] * 0.59 + A[2] * 0.11;
            return fH.rgb(Q, Q, Q)
        },
        fade(A) {
            return this.alpha(this.valpha - this.valpha * A)
        },
        opaquer(A) {
            return this.alpha(this.valpha + this.valpha * A)
        },
        rotate(A) {
            let Q = this.hsl(),
                B = Q.color[0];
            return B = (B + A) % 360, B = B < 0 ? 360 + B : B, Q.color[0] = B, Q
        },
        mix(A, Q) {
            if (!A || !A.rgb) throw Error('Argument to "mix" was not a Color instance, but rather an instance of ' + typeof A);
            let B = A.rgb(),
                G = this.rgb(),
                Z = Q === void 0 ? 0.5 : Q,
                Y = 2 * Z - 1,
                J = B.alpha() - G.alpha(),
                X = ((Y * J === -1 ? Y : (Y + J) / (1 + Y * J)) + 1) / 2,
                I = 1 - X;
            return fH.rgb(X * B.red() + I * G.red(), X * B.green() + I * G.green(), X * B.blue() + I * G.blue(), B.alpha() * Z + G.alpha() * (1 - Z))
        }
    };
    for (let A of Object.keys(jN)) {
        if (nHB.includes(A)) continue;
        let {
            channels: Q
        } = jN[A];
        fH.prototype[A] = function(...B) {
            if (this.model === A) return new fH(this);
            if (B.length > 0) return new fH(B, A);
            return new fH([...z03(jN[this.model][A].raw(this.color)), this.valpha], A)
        }, fH[A] = function(...B) {
            let G = B[0];
            if (typeof G === "number") G = Ei1(B, Q);
            return new fH(G, A)
        }
    }

    function F03(A, Q) {
        return Number(A.toFixed(Q))
    }

    function E03(A) {
        return function(Q) {
            return F03(Q, A)
        }
    }

    function WI(A, Q, B) {
        A = Array.isArray(A) ? A : [A];
        for (let G of A)(ieA[G] || (ieA[G] = []))[Q] = B;
        return A = A[0],
            function(G) {
                let Z;
                if (G !== void 0) {
                    if (B) G = B(G);
                    return Z = this[A](), Z.color[Q] = G, Z
                }
                if (Z = this[A]().color[Q], B) Z = B(Z);
                return Z
            }
    }

    function $V(A) {
        return function(Q) {
            return Math.max(0, Math.min(A, Q))
        }
    }

    function z03(A) {
        return Array.isArray(A) ? A : [A]
    }

    function Ei1(A, Q) {
        for (let B = 0; B < Q; B++)
            if (typeof A[B] !== "number") A[B] = 0;
        return A
    }
    aHB.exports = fH
});
