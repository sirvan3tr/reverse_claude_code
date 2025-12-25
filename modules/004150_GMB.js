var GMB = U((JNG, BMB) => {
    var kI3 = /^xn--/,
        bI3 = /[^\0-\x7F]/,
        fI3 = /[\x2E\u3002\uFF0E\uFF61]/g,
        hI3 = {
            overflow: "Overflow: input needs wider integers to process",
            "not-basic": "Illegal input >= 0x80 (not a basic code point)",
            "invalid-input": "Invalid input"
        },
        Pv = Math.floor,
        Br1 = String.fromCharCode;

    function En(A) {
        throw RangeError(hI3[A])
    }

    function gI3(A, Q) {
        let B = [],
            G = A.length;
        while (G--) B[G] = Q(A[G]);
        return B
    }

    function sOB(A, Q) {
        let B = A.split("@"),
            G = "";
        if (B.length > 1) G = B[0] + "@", A = B[1];
        A = A.replace(fI3, ".");
        let Z = A.split("."),
            Y = gI3(Z, Q).join(".");
        return G + Y
    }

    function tOB(A) {
        let Q = [],
            B = 0,
            G = A.length;
        while (B < G) {
            let Z = A.charCodeAt(B++);
            if (Z >= 55296 && Z <= 56319 && B < G) {
                let Y = A.charCodeAt(B++);
                if ((Y & 64512) == 56320) Q.push(((Z & 1023) << 10) + (Y & 1023) + 65536);
                else Q.push(Z), B--
            } else Q.push(Z)
        }
        return Q
    }
    var uI3 = (A) => String.fromCodePoint(...A),
        mI3 = function(A) {
            if (A >= 48 && A < 58) return 26 + (A - 48);
            if (A >= 65 && A < 91) return A - 65;
            if (A >= 97 && A < 123) return A - 97;
            return 36
        },
        rOB = function(A, Q) {
            return A + 22 + 75 * (A < 26) - ((Q != 0) << 5)
        },
        eOB = function(A, Q, B) {
            let G = 0;
            A = B ? Pv(A / 700) : A >> 1, A += Pv(A / Q);
            for (; A > 455; G += 36) A = Pv(A / 35);
            return Pv(G + 36 * A / (A + 38))
        },
        AMB = function(A) {
            let Q = [],
                B = A.length,
                G = 0,
                Z = 128,
                Y = 72,
                J = A.lastIndexOf("-");
            if (J < 0) J = 0;
            for (let X = 0; X < J; ++X) {
                if (A.charCodeAt(X) >= 128) En("not-basic");
                Q.push(A.charCodeAt(X))
            }
            for (let X = J > 0 ? J + 1 : 0; X < B;) {
                let I = G;
                for (let K = 1, V = 36;; V += 36) {
                    if (X >= B) En("invalid-input");
                    let H = mI3(A.charCodeAt(X++));
                    if (H >= 36) En("invalid-input");
                    if (H > Pv((2147483647 - G) / K)) En("overflow");
                    G += H * K;
                    let D = V <= Y ? 1 : V >= Y + 26 ? 26 : V - Y;
                    if (H < D) break;
                    let F = 36 - D;
                    if (K > Pv(2147483647 / F)) En("overflow");
                    K *= F
                }
                let W = Q.length + 1;
                if (Y = eOB(G - I, W, I == 0), Pv(G / W) > 2147483647 - Z) En("overflow");
                Z += Pv(G / W), G %= W, Q.splice(G++, 0, Z)
            }
            return String.fromCodePoint(...Q)
        },
        QMB = function(A) {
            let Q = [];
            A = tOB(A);
            let B = A.length,
                G = 128,
                Z = 0,
                Y = 72;
            for (let I of A)
                if (I < 128) Q.push(Br1(I));
            let J = Q.length,
                X = J;
            if (J) Q.push("-");
            while (X < B) {
                let I = 2147483647;
                for (let K of A)
                    if (K >= G && K < I) I = K;
                let W = X + 1;
                if (I - G > Pv((2147483647 - Z) / W)) En("overflow");
                Z += (I - G) * W, G = I;
                for (let K of A) {
                    if (K < G && ++Z > 2147483647) En("overflow");
                    if (K === G) {
                        let V = Z;
                        for (let H = 36;; H += 36) {
                            let D = H <= Y ? 1 : H >= Y + 26 ? 26 : H - Y;
                            if (V < D) break;
                            let F = V - D,
                                E = 36 - D;
                            Q.push(Br1(rOB(D + F % E, 0))), V = Pv(F / E)
                        }
                        Q.push(Br1(rOB(V, 0))), Y = eOB(Z, W, X === J), Z = 0, ++X
                    }
                }++Z, ++G
            }
            return Q.join("")
        },
        dI3 = function(A) {
            return sOB(A, function(Q) {
                return kI3.test(Q) ? AMB(Q.slice(4).toLowerCase()) : Q
            })
        },
        pI3 = function(A) {
            return sOB(A, function(Q) {
                return bI3.test(Q) ? "xn--" + QMB(Q) : Q
            })
        },
        cI3 = {
            version: "2.3.1",
            ucs2: {
                decode: tOB,
                encode: uI3
            },
            decode: AMB,
            encode: QMB,
            toASCII: pI3,
            toUnicode: dI3
        };
    BMB.exports = cI3
});
