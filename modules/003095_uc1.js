var uc1 = U((WZG, kXB) => {
    var {
        tokenChars: SNA
    } = VYA();

    function Jv(A, Q, B) {
        if (A[Q] === void 0) A[Q] = [B];
        else A[Q].push(B)
    }

    function dr8(A) {
        let Q = Object.create(null),
            B = Object.create(null),
            G = !1,
            Z = !1,
            Y = !1,
            J, X, I = -1,
            W = -1,
            K = -1,
            V = 0;
        for (; V < A.length; V++)
            if (W = A.charCodeAt(V), J === void 0)
                if (K === -1 && SNA[W] === 1) {
                    if (I === -1) I = V
                } else if (V !== 0 && (W === 32 || W === 9)) {
            if (K === -1 && I !== -1) K = V
        } else if (W === 59 || W === 44) {
            if (I === -1) throw SyntaxError(`Unexpected character at index ${V}`);
            if (K === -1) K = V;
            let D = A.slice(I, K);
            if (W === 44) Jv(Q, D, B), B = Object.create(null);
            else J = D;
            I = K = -1
        } else throw SyntaxError(`Unexpected character at index ${V}`);
        else if (X === void 0)
            if (K === -1 && SNA[W] === 1) {
                if (I === -1) I = V
            } else if (W === 32 || W === 9) {
            if (K === -1 && I !== -1) K = V
        } else if (W === 59 || W === 44) {
            if (I === -1) throw SyntaxError(`Unexpected character at index ${V}`);
            if (K === -1) K = V;
            if (Jv(B, A.slice(I, K), !0), W === 44) Jv(Q, J, B), B = Object.create(null), J = void 0;
            I = K = -1
        } else if (W === 61 && I !== -1 && K === -1) X = A.slice(I, V), I = K = -1;
        else throw SyntaxError(`Unexpected character at index ${V}`);
        else if (Z) {
            if (SNA[W] !== 1) throw SyntaxError(`Unexpected character at index ${V}`);
            if (I === -1) I = V;
            else if (!G) G = !0;
            Z = !1
        } else if (Y)
            if (SNA[W] === 1) {
                if (I === -1) I = V
            } else if (W === 34 && I !== -1) Y = !1, K = V;
        else if (W === 92) Z = !0;
        else throw SyntaxError(`Unexpected character at index ${V}`);
        else if (W === 34 && A.charCodeAt(V - 1) === 61) Y = !0;
        else if (K === -1 && SNA[W] === 1) {
            if (I === -1) I = V
        } else if (I !== -1 && (W === 32 || W === 9)) {
            if (K === -1) K = V
        } else if (W === 59 || W === 44) {
            if (I === -1) throw SyntaxError(`Unexpected character at index ${V}`);
            if (K === -1) K = V;
            let D = A.slice(I, K);
            if (G) D = D.replace(/\\/g, ""), G = !1;
            if (Jv(B, X, D), W === 44) Jv(Q, J, B), B = Object.create(null), J = void 0;
            X = void 0, I = K = -1
        } else throw SyntaxError(`Unexpected character at index ${V}`);
        if (I === -1 || Y || W === 32 || W === 9) throw SyntaxError("Unexpected end of input");
        if (K === -1) K = V;
        let H = A.slice(I, K);
        if (J === void 0) Jv(Q, H, B);
        else {
            if (X === void 0) Jv(B, H, !0);
            else if (G) Jv(B, X, H.replace(/\\/g, ""));
            else Jv(B, X, H);
            Jv(Q, J, B)
        }
        return Q
    }

    function pr8(A) {
        return Object.keys(A).map((Q) => {
            let B = A[Q];
            if (!Array.isArray(B)) B = [B];
            return B.map((G) => {
                return [Q].concat(Object.keys(G).map((Z) => {
                    let Y = G[Z];
                    if (!Array.isArray(Y)) Y = [Y];
                    return Y.map((J) => J === !0 ? Z : `${Z}=${J}`).join("; ")
                })).join("; ")
            }).join(", ")
        }).join(", ")
    }
    kXB.exports = {
        format: pr8,
        parse: dr8
    }
});
