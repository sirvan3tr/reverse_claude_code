function hU3(A, Q, B) {
    var G;
    let Z = new Map,
        Y = new Set;
    if ((G = A.queryParameters) === null || G === void 0 ? void 0 : G.length)
        for (let J of A.queryParameters) {
            if (J.mapper.type.name === "Sequence" && J.mapper.serializedName) Y.add(J.mapper.serializedName);
            let X = Sn(Q, J, B);
            if (X !== void 0 && X !== null || J.mapper.required) {
                X = A.serializer.serialize(J.mapper, X, uv(J));
                let I = J.collectionFormat ? vU3[J.collectionFormat] : "";
                if (Array.isArray(X)) X = X.map((W) => {
                    if (W === null || W === void 0) return "";
                    return W
                });
                if (J.collectionFormat === "Multi" && X.length === 0) continue;
                else if (Array.isArray(X) && (J.collectionFormat === "SSV" || J.collectionFormat === "TSV")) X = X.join(I);
                if (!J.skipEncoding)
                    if (Array.isArray(X)) X = X.map((W) => {
                        return encodeURIComponent(W)
                    });
                    else X = encodeURIComponent(X);
                if (Array.isArray(X) && (J.collectionFormat === "CSV" || J.collectionFormat === "Pipes")) X = X.join(I);
                Z.set(J.mapper.serializedName || uv(J), X)
            }
        }
    return {
        queryParams: Z,
        sequenceParams: Y
    }
}

