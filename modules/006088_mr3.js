async function mr3(A, Q, B, G) {
    var Z, Y;
    let J = new URL(A),
        X = (Z = G === null || G === void 0 ? void 0 : G.protocolVersion) !== null && Z !== void 0 ? Z : Da,
        I;
    if (G === null || G === void 0 ? void 0 : G.metadataUrl) I = new URL(G.metadataUrl);
    else {
        let K = gr3(Q, J.pathname);
        I = new URL(K, (Y = G === null || G === void 0 ? void 0 : G.metadataServerUrl) !== null && Y !== void 0 ? Y : J), I.search = J.search
    }
    let W = await VA2(I, X, B);
    if (!(G === null || G === void 0 ? void 0 : G.metadataUrl) && ur3(W, J.pathname)) {
        let K = new URL(`/.well-known/${Q}`, J);
        W = await VA2(K, X, B)
    }
    return W
}

