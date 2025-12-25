class dNA {
    width;
    height;
    ink2;
    stylePool;
    operations = [];
    charCache = new Map;
    styledCharsToStringCache = {};
    constructor(A) {
        let {
            width: Q,
            height: B,
            ink2: G = !1,
            stylePool: Z
        } = A;
        this.width = Q, this.height = B, this.ink2 = G, this.stylePool = Z
    }
    blit(A, Q) {
        this.operations.push({
            type: "blit",
            src: A,
            region: Q
        })
    }
    clear(A) {
        this.operations.push({
            type: "clear",
            region: A
        })
    }
    write(A, Q, B) {
        if (!B) return;
        this.operations.push({
            type: "write",
            x: A,
            y: Q,
            text: B
        })
    }
    clip(A) {
        this.operations.push({
            type: "clip",
            clip: A
        })
    }
    unclip() {
        this.operations.push({
            type: "unclip"
        })
    }
    get() {
        let A = Array(this.height);
        for (let Z = 0; Z < this.height; Z++) A[Z] = Array(this.width).fill(dIB);
        let Q = UYA(this.width, this.height, this.stylePool),
            B = [];
        for (let Z of this.operations) {
            if (Z.type === "clip") B.push(Z.clip);
            if (Z.type === "unclip") B.pop();
            if (Z.type === "blit") {
                let {
                    src: Y,
                    region: J
                } = Z, X = Math.min(J.y + J.height, this.height, Y.height), I = Math.min(J.x + J.width, this.width, Y.width);
                for (let W = J.y; W < X; W++)
                    for (let K = J.x; K < I; K++) {
                        let V = dtA(Y, {
                            x: K,
                            y: W
                        });
                        if (V) mNA(Q, {
                            x: K,
                            y: W
                        }, V)
                    }
            }
            if (Z.type === "clear") {
                let {
                    region: Y
                } = Z, J = Math.min(Y.y + Y.height, this.height), X = Math.min(Y.x + Y.width, this.width);
                for (let I = Math.max(0, Y.y); I < J; I++)
                    for (let W = Math.max(0, Y.x); W < X; W++) mNA(Q, {
                        x: W,
                        y: I
                    }, Q.emptyCell)
            }
            if (Z.type === "write") {
                let {
                    text: Y
                } = Z, {
                    x: J,
                    y: X
                } = Z, I = Y.split(`
`), W = B.at(-1);
                if (W) {
                    let V = typeof W?.x1 === "number" && typeof W?.x2 === "number",
                        H = typeof W?.y1 === "number" && typeof W?.y2 === "number";
                    if (V) {
                        let D = BYA(Y);
                        if (J + D < W.x1 || J > W.x2) continue
                    }
                    if (H) {
                        let D = I.length;
                        if (X + D < W.y1 || X > W.y2) continue
                    }
                    if (V) {
                        if (I = I.map((D) => {
                                let F = J < W.x1 ? W.x1 - J : 0,
                                    E = qY(D),
                                    z = J + E > W.x2 ? W.x2 - J : E;
                                return gNA(D, F, z)
                            }), J < W.x1) J = W.x1
                    }
                    if (H) {
                        let D = X < W.y1 ? W.y1 - X : 0,
                            F = I.length,
                            E = X + F > W.y2 ? W.y2 - X : F;
                        if (I = I.slice(D, E), X < W.y1) X = W.y1
                    }
                }
                let K = 0;
                for (let V of I) {
                    let H = A[X + K];
                    if (!H) continue;
                    let D = this.charCache.get(V);
                    if (!D) {
                        let E = PIB(CYA(V));
                        D = this.ink2 ? Kt8(E) : E, this.charCache.set(V, D)
                    }
                    let F = J;
                    for (let E = 0; E < D.length; E++) {
                        let z = D[E];
                        if (this.ink2) {
                            let L = z.value.codePointAt(0);
                            if (L === 8203 || L === 8204 || L === 8205 || L === 65279 || L === 8288) continue;
                            if (L !== void 0 && L <= 31) {
                                if (L === 9) {
                                    let M = 8 - F % 8;
                                    for (let R = 0; R < M && F < this.width; R++) H[F] = dIB, mNA(Q, {
                                        x: F,
                                        y: X + K
                                    }, {
                                        char: " ",
                                        styleId: this.stylePool.none,
                                        width: 0,
                                        hyperlink: void 0
                                    }), F++
                                } else if (L === 27) {
                                    let N = D[E + 1]?.value,
                                        M = N?.codePointAt(0);
                                    if (N === "(" || N === ")" || N === "*" || N === "+") E += 2;
                                    else if (N === "[") {
                                        E++;
                                        while (E < D.length - 1) {
                                            E++;
                                            let R = D[E]?.value.codePointAt(0);
                                            if (R !== void 0 && R >= 64 && R <= 126) break
                                        }
                                    } else if (N === "]" || N === "P" || N === "_" || N === "^" || N === "X") {
                                        E++;
                                        while (E < D.length - 1) {
                                            E++;
                                            let R = D[E]?.value;
                                            if (R === "\x07") break;
                                            if (R === "\x1B") {
                                                if (D[E + 1]?.value === "\\") {
                                                    E++;
                                                    break
                                                }
                                            }
                                        }
                                    } else if (M !== void 0 && M >= 48 && M <= 126) E++
                                }
                                continue
                            }
                        }
                        H[F] = z;
                        let $ = z.fullWidth || z.value.length > 1;
                        if (this.ink2) {
                            let L = {
                                    x: F,
                                    y: X + K
                                },
                                N = uIB(z.styles),
                                M = N ? mIB(z.styles) : z.styles;
                            mNA(Q, L, {
                                char: z.value,
                                styleId: this.stylePool.intern(M),
                                width: $ ? 1 : 0,
                                hyperlink: N ?? void 0
                            })
                        }
                        if ($) H[F + 1] = {
                            type: "char",
                            value: "",
                            fullWidth: !1,
                            styles: z.styles
                        };
                        F += $ ? 2 : 1
                    }
                    K++
                }
            }
        }
        return {
            output: this.ink2 ? "" : A.map((Z) => {
                let Y = Z.filter((X) => X !== void 0),
                    J = JSON.stringify(Y);
                if (!Object.prototype.hasOwnProperty.call(this.styledCharsToStringCache, J)) {
                    let X = SIB(Y).trimEnd();
                    this.styledCharsToStringCache[J] = X
                }
                return this.styledCharsToStringCache[J]
            }).join(`
`),
            height: A.length,
            screen: Q
        }
    }
}

