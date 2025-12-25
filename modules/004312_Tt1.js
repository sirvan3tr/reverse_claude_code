function Tt1(A, Q) {
    var B, G;
    let Z = A.parsedHeaders;
    if (A.request.method === "HEAD") return Object.assign(Object.assign({}, Z), {
        body: A.parsedBody
    });
    let Y = Q && Q.bodyMapper,
        J = Boolean(Y === null || Y === void 0 ? void 0 : Y.nullable),
        X = Y === null || Y === void 0 ? void 0 : Y.type.name;
    if (X === "Stream") return Object.assign(Object.assign({}, Z), {
        blobBody: A.blobBody,
        readableStreamBody: A.readableStreamBody
    });
    let I = X === "Composite" && Y.type.modelProperties || {},
        W = Object.keys(I).some((K) => I[K].serializedName === "");
    if (X === "Sequence" || W) {
        let K = (B = A.parsedBody) !== null && B !== void 0 ? B : [];
        for (let V of Object.keys(I))
            if (I[V].serializedName) K[V] = (G = A.parsedBody) === null || G === void 0 ? void 0 : G[V];
        if (Z)
            for (let V of Object.keys(Z)) K[V] = Z[V];
        return J && !A.parsedBody && !Z && Object.getOwnPropertyNames(I).length === 0 ? null : K
    }
    return sC3({
        body: A.parsedBody,
        headers: Z,
        hasNullableType: J,
        shouldWrapBody: rC3(A.parsedBody, X)
    })
}
