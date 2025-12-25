function kU3(A, Q, B) {
    var G;
    let Z = new Map;
    if ((G = A.urlParameters) === null || G === void 0 ? void 0 : G.length)
        for (let Y of A.urlParameters) {
            let J = Sn(Q, Y, B),
                X = uv(Y);
            if (J = A.serializer.serialize(Y.mapper, J, X), !Y.skipEncoding) J = encodeURIComponent(J);
            Z.set(`{${Y.mapper.serializedName||X}}`, J)
        }
    return Z
}

