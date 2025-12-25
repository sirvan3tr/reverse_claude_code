function PU3(A, Q, B) {
    var G, Z;
    if (B.headerParameters)
        for (let J of B.headerParameters) {
            let X = Sn(Q, J);
            if (X !== null && X !== void 0 || J.mapper.required) {
                X = B.serializer.serialize(J.mapper, X, uv(J));
                let I = J.mapper.headerCollectionPrefix;
                if (I)
                    for (let W of Object.keys(X)) A.headers.set(I + W, X[W]);
                else A.headers.set(J.mapper.serializedName || uv(J), X)
            }
        }
    let Y = (Z = (G = Q.options) === null || G === void 0 ? void 0 : G.requestOptions) === null || Z === void 0 ? void 0 : Z.customHeaders;
    if (Y)
        for (let J of Object.keys(Y)) A.headers.set(J, Y[J])
}

