var DMB = U((WNG, HMB) => {
    var Zr1 = GMB(),
        sM = YMB(),
        WMB = JMB(),
        {
            STATUS_MAPPING: zn
        } = IMB();

    function Gr1(A) {
        return /[^\x00-\x7F]/u.test(A)
    }

    function KMB(A) {
        let Q = 0,
            B = WMB.length - 1;
        while (Q <= B) {
            let G = Math.floor((Q + B) / 2),
                Z = WMB[G],
                Y = Array.isArray(Z[0]) ? Z[0][0] : Z[0],
                J = Array.isArray(Z[0]) ? Z[0][1] : Z[0];
            if (Y <= A && J >= A) return Z.slice(1);
            else if (Y > A) B = G - 1;
            else Q = G + 1
        }
        return null
    }

    function JW3(A, {
        transitionalProcessing: Q
    }) {
        let B = "";
        for (let G of A) {
            let [Z, Y] = KMB(G.codePointAt(0));
            switch (Z) {
                case zn.disallowed:
                    B += G;
                    break;
                case zn.ignored:
                    break;
                case zn.mapped:
                    if (Q && G === "ẞ") B += "ss";
                    else B += Y;
                    break;
                case zn.deviation:
                    if (Q) B += Y;
                    else B += G;
                    break;
                case zn.valid:
                    B += G;
                    break
            }
        }
        return B
    }

    function XW3(A, {
        checkHyphens: Q,
        checkBidi: B,
        checkJoiners: G,
        transitionalProcessing: Z,
        useSTD3ASCIIRules: Y,
        isBidi: J
    }) {
        if (A.length === 0) return !0;
        if (A.normalize("NFC") !== A) return !1;
        let X = Array.from(A);
        if (Q) {
            if (X[2] === "-" && X[3] === "-" || (A.startsWith("-") || A.endsWith("-"))) return !1
        }
        if (!Q) {
            if (A.startsWith("xn--")) return !1
        }
        if (A.includes(".")) return !1;
        if (sM.combiningMarks.test(X[0])) return !1;
        for (let I of X) {
            let W = I.codePointAt(0),
                [K] = KMB(W);
            if (Z) {
                if (K !== zn.valid) return !1
            } else if (K !== zn.valid && K !== zn.deviation) return !1;
            if (Y && W <= 127) {
                if (!/^(?:[a-z]|[0-9]|-)$/u.test(I)) return !1
            }
        }
        if (G) {
            let I = 0;
            for (let [W, K] of X.entries())
                if (K === "‌" || K === "‍") {
                    if (W > 0) {
                        if (sM.combiningClassVirama.test(X[W - 1])) continue;
                        if (K === "‌") {
                            let V = X.indexOf("‌", W + 1),
                                H = V < 0 ? X.slice(I) : X.slice(I, V);
                            if (sM.validZWNJ.test(H.join(""))) {
                                I = W + 1;
                                continue
                            }
                        }
                    }
                    return !1
                }
        }
        if (B && J) {
            let I;
            if (sM.bidiS1LTR.test(X[0])) I = !1;
            else if (sM.bidiS1RTL.test(X[0])) I = !0;
            else return !1;
            if (I) {
                if (!sM.bidiS2.test(A) || !sM.bidiS3.test(A) || sM.bidiS4EN.test(A) && sM.bidiS4AN.test(A)) return !1
            } else if (!sM.bidiS5.test(A) || !sM.bidiS6.test(A)) return !1
        }
        return !0
    }

    function IW3(A) {
        let Q = A.map((B) => {
            if (B.startsWith("xn--")) try {
                return Zr1.decode(B.substring(4))
            } catch {
                return ""
            }
            return B
        }).join(".");
        return sM.bidiDomain.test(Q)
    }

    function VMB(A, Q) {
        let B = JW3(A, Q);
        B = B.normalize("NFC");
        let G = B.split("."),
            Z = IW3(G),
            Y = !1;
        for (let [J, X] of G.entries()) {
            let I = X,
                W = Q.transitionalProcessing;
            if (I.startsWith("xn--")) {
                if (Gr1(I)) {
                    Y = !0;
                    continue
                }
                try {
                    I = Zr1.decode(I.substring(4))
                } catch {
                    if (!Q.ignoreInvalidPunycode) {
                        Y = !0;
                        continue
                    }
                }
                if (G[J] = I, I === "" || !Gr1(I)) Y = !0;
                W = !1
            }
            if (Y) continue;
            if (!XW3(I, {
                    ...Q,
                    transitionalProcessing: W,
                    isBidi: Z
                })) Y = !0
        }
        return {
            string: G.join("."),
            error: Y
        }
    }

    function WW3(A, {
        checkHyphens: Q = !1,
        checkBidi: B = !1,
        checkJoiners: G = !1,
        useSTD3ASCIIRules: Z = !1,
        verifyDNSLength: Y = !1,
        transitionalProcessing: J = !1,
        ignoreInvalidPunycode: X = !1
    } = {}) {
        let I = VMB(A, {
                checkHyphens: Q,
                checkBidi: B,
                checkJoiners: G,
                useSTD3ASCIIRules: Z,
                transitionalProcessing: J,
                ignoreInvalidPunycode: X
            }),
            W = I.string.split(".");
        if (W = W.map((K) => {
                if (Gr1(K)) try {
                    return `xn--${Zr1.encode(K)}`
                } catch {
                    I.error = !0
                }
                return K
            }), Y) {
            let K = W.join(".").length;
            if (K > 253 || K === 0) I.error = !0;
            for (let V = 0; V < W.length; ++V)
                if (W[V].length > 63 || W[V].length === 0) {
                    I.error = !0;
                    break
                }
        }
        if (I.error) return null;
        return W.join(".")
    }

    function KW3(A, {
        checkHyphens: Q = !1,
        checkBidi: B = !1,
        checkJoiners: G = !1,
        useSTD3ASCIIRules: Z = !1,
        transitionalProcessing: Y = !1,
        ignoreInvalidPunycode: J = !1
    } = {}) {
        let X = VMB(A, {
            checkHyphens: Q,
            checkBidi: B,
            checkJoiners: G,
            useSTD3ASCIIRules: Z,
            transitionalProcessing: Y,
            ignoreInvalidPunycode: J
        });
        return {
            domain: X.string,
            error: X.error
        }
    }
    HMB.exports = {
        toASCII: WW3,
        toUnicode: KW3
    }
});
