function CDA(A, Q, B = !1) {
    if (!A) return null;
    let G = A.substring(0, Q);
    if (B) {
        let W = /@"([^"]*)"?$/,
            K = G.match(W);
        if (K && K.index !== void 0) {
            let H = A.substring(Q).match(/^[^"]*"?/),
                D = H ? H[0] : "";
            return {
                token: K[0] + D,
                startPos: K.index,
                isQuoted: !0
            }
        }
    }
    let Z = B ? /(@[a-zA-Z0-9_\-./\\()[\]~]*|[a-zA-Z0-9_\-./\\()[\]~]+)$/ : /[a-zA-Z0-9_\-./\\()[\]~]+$/,
        Y = G.match(Z);
    if (!Y || Y.index === void 0) return null;
    let X = A.substring(Q).match(/^[a-zA-Z0-9_\-./\\()[\]~]+/),
        I = X ? X[0] : "";
    return {
        token: Y[0] + I,
        startPos: Y.index,
        isQuoted: !1
    }
}

