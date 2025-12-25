function XM0(A) {
    let Q = new Map;
    if (!A.includes("<<")) return {
        processedCommand: A,
        heredocs: Q
    };
    let B = new RegExp(AJ7.source, "g"),
        G = [],
        Z;
    while ((Z = B.exec(A)) !== null) {
        let W = Z.index;
        if (QJ7(A, W)) continue;
        if (BJ7(A, W)) continue;
        let K = Z[0],
            V = Z[3],
            H = W + K.length,
            F = A.slice(H).indexOf(`
`);
        if (F === -1) continue;
        let E = H + F,
            $ = A.slice(E + 1).split(`
`),
            L = -1;
        for (let S = 0; S < $.length; S++)
            if ($[S].trim() === V) {
                L = S;
                break
            } if (L === -1) continue;
        let M = $.slice(0, L + 1).join(`
`).length,
            R = E + 1 + M,
            j = A.slice(W, H),
            P = A.slice(E, R),
            b = j + P;
        G.push({
            fullText: b,
            delimiter: V,
            operatorStartIndex: W,
            operatorEndIndex: H,
            contentStartIndex: E,
            contentEndIndex: R
        })
    }
    if (G.length === 0) return {
        processedCommand: A,
        heredocs: Q
    };
    let Y = G.filter((W, K, V) => {
        for (let H of V) {
            if (W === H) continue;
            if (W.operatorStartIndex > H.contentStartIndex && W.operatorStartIndex < H.contentEndIndex) return !1
        }
        return !0
    });
    if (Y.length === 0) return {
        processedCommand: A,
        heredocs: Q
    };
    if (new Set(Y.map((W) => W.contentStartIndex)).size < Y.length) return {
        processedCommand: A,
        heredocs: Q
    };
    Y.sort((W, K) => K.contentEndIndex - W.contentEndIndex);
    let X = eY7(),
        I = A;
    return Y.forEach((W, K) => {
        let V = Y.length - 1 - K,
            H = `${sY7}${V}_${X}${tY7}`;
        Q.set(H, W), I = I.slice(0, W.operatorStartIndex) + H + I.slice(W.operatorEndIndex, W.contentStartIndex) + I.slice(W.contentEndIndex)
    }), {
        processedCommand: I,
        heredocs: Q
    }
}

