var nXQ, aXQ, _O1, i5A, nCA, oXQ, n5A, qS4 = (A, Q = {}) => {
        if (Q.level && !(Number.isInteger(Q.level) && Q.level >= 0 && Q.level <= 3)) throw Error("The `level` option should be an integer from 0 to 3");
        let B = nXQ ? nXQ.level : 0;
        A.level = Q.level === void 0 ? B : Q.level
    },
    rXQ = (A) => {
        let Q = (...B) => B.join(" ");
        return qS4(Q, A), Object.setPrototypeOf(Q, aCA.prototype), Q
    },
    jO1 = (A, Q, B, ...G) => {
        if (A === "rgb") {
            if (Q === "ansi16m") return Uj[B].ansi16m(...G);
            if (Q === "ansi256") return Uj[B].ansi256(Uj.rgbToAnsi256(...G));
            return Uj[B].ansi(Uj.rgbToAnsi(...G))
        }
        if (A === "hex") return jO1("rgb", Q, B, ...Uj.hexToRgb(...G));
        return Uj[B][A](...G)
    },
    NS4, LS4, TO1 = (A, Q, B) => {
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
    BcA = (A, Q, B) => {
        let G = (...Z) => OS4(G, Z.length === 1 ? "" + Z[0] : Z.join(" "));
        return Object.setPrototypeOf(G, LS4), G[_O1] = A, G[i5A] = Q, G[nCA] = B, G
    },
    OS4 = (A, Q) => {
        if (A.level <= 0 || !Q) return A[nCA] ? "" : Q;
        let B = A[i5A];
        if (B === void 0) return Q;
        let {
            openAll: G,
            closeAll: Z
        } = B;
        if (Q.includes("\x1B"))
            while (B !== void 0) Q = lXQ(Q, B.close, B.open), B = B.parent;
        let Y = Q.indexOf(`
`);
        if (Y !== -1) Q = iXQ(Q, Z, G, Y);
        return G + Q + Z
    },
    MS4, di7, V1;
