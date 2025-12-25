var zZ2 = U((_IZ, EZ2) => {
    var oPA = tG2(),
        {
            stdout: LY0,
            stderr: OY0
        } = QZ2(),
        {
            stringReplaceAll: TJ5,
            stringEncaseCRLFWithFirstIndex: PJ5
        } = GZ2(),
        {
            isArray: R71
        } = Array,
        KZ2 = ["ansi", "ansi", "ansi256", "ansi16m"],
        jKA = Object.create(null),
        SJ5 = (A, Q = {}) => {
            if (Q.level && !(Number.isInteger(Q.level) && Q.level >= 0 && Q.level <= 3)) throw Error("The `level` option should be an integer from 0 to 3");
            let B = LY0 ? LY0.level : 0;
            A.level = Q.level === void 0 ? B : Q.level
        };
    class VZ2 {
        constructor(A) {
            return HZ2(A)
        }
    }
    var HZ2 = (A) => {
        let Q = {};
        return SJ5(Q, A), Q.template = (...B) => FZ2(Q.template, ...B), Object.setPrototypeOf(Q, _71.prototype), Object.setPrototypeOf(Q.template, Q), Q.template.constructor = () => {
            throw Error("`chalk.constructor()` is deprecated. Use `new chalk.Instance()` instead.")
        }, Q.template.Instance = VZ2, Q.template
    };

    function _71(A) {
        return HZ2(A)
    }
    for (let [A, Q] of Object.entries(oPA)) jKA[A] = {
        get() {
            let B = j71(this, MY0(Q.open, Q.close, this._styler), this._isEmpty);
            return Object.defineProperty(this, A, {
                value: B
            }), B
        }
    };
    jKA.visible = {
        get() {
            let A = j71(this, this._styler, !0);
            return Object.defineProperty(this, "visible", {
                value: A
            }), A
        }
    };
    var DZ2 = ["rgb", "hex", "keyword", "hsl", "hsv", "hwb", "ansi", "ansi256"];
    for (let A of DZ2) jKA[A] = {
        get() {
            let {
                level: Q
            } = this;
            return function(...B) {
                let G = MY0(oPA.color[KZ2[Q]][A](...B), oPA.color.close, this._styler);
                return j71(this, G, this._isEmpty)
            }
        }
    };
    for (let A of DZ2) {
        let Q = "bg" + A[0].toUpperCase() + A.slice(1);
        jKA[Q] = {
            get() {
                let {
                    level: B
                } = this;
                return function(...G) {
                    let Z = MY0(oPA.bgColor[KZ2[B]][A](...G), oPA.bgColor.close, this._styler);
                    return j71(this, Z, this._isEmpty)
                }
            }
        }
    }
    var xJ5 = Object.defineProperties(() => {}, {
            ...jKA,
            level: {
                enumerable: !0,
                get() {
                    return this._generator.level
                },
                set(A) {
                    this._generator.level = A
                }
            }
        }),
        MY0 = (A, Q, B) => {
            let G, Z;
            if (B === void 0) G = A, Z = Q;
            else G = B.openAll + A, Z = Q + B.closeAll;
            return {
                open: A,
                close: Q,
                openAll: G,
                closeAll: Z,
                parent: B
            }
        },
        j71 = (A, Q, B) => {
            let G = (...Z) => {
                if (R71(Z[0]) && R71(Z[0].raw)) return WZ2(G, FZ2(G, ...Z));
                return WZ2(G, Z.length === 1 ? "" + Z[0] : Z.join(" "))
            };
            return Object.setPrototypeOf(G, xJ5), G._generator = A, G._styler = Q, G._isEmpty = B, G
        },
        WZ2 = (A, Q) => {
            if (A.level <= 0 || !Q) return A._isEmpty ? "" : Q;
            let B = A._styler;
            if (B === void 0) return Q;
            let {
                openAll: G,
                closeAll: Z
            } = B;
            if (Q.indexOf("\x1B") !== -1)
                while (B !== void 0) Q = TJ5(Q, B.close, B.open), B = B.parent;
            let Y = Q.indexOf(`
`);
            if (Y !== -1) Q = PJ5(Q, Z, G, Y);
            return G + Q + Z
        },
        NY0, FZ2 = (A, ...Q) => {
            let [B] = Q;
            if (!R71(B) || !R71(B.raw)) return Q.join(" ");
            let G = Q.slice(1),
                Z = [B.raw[0]];
            for (let Y = 1; Y < B.length; Y++) Z.push(String(G[Y - 1]).replace(/[{}\\]/g, "\\$&"), String(B.raw[Y]));
            if (NY0 === void 0) NY0 = IZ2();
            return NY0(A, Z.join(""))
        };
    Object.defineProperties(_71.prototype, jKA);
    var T71 = _71();
    T71.supportsColor = LY0;
    T71.stderr = _71({
        level: OY0 ? OY0.level : 0
    });
    T71.stderr.supportsColor = OY0;
    EZ2.exports = T71
});
