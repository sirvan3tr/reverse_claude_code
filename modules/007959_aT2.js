function aT2(A, Q) {
    let B = Q.target === "openAi",
        G = {
            type: "object",
            properties: {}
        },
        Z = [],
        Y = A.shape();
    for (let X in Y) {
        let I = Y[X];
        if (I === void 0 || I._def === void 0) continue;
        let W = uy5(I);
        if (W && B) {
            if (I instanceof yN) I = I._def.innerType;
            if (!I.isNullable()) I = I.nullable();
            W = !1
        }
        let K = i4(I._def, {
            ...Q,
            currentPath: [...Q.currentPath, "properties", X],
            propertyPath: [...Q.currentPath, "properties", X]
        });
        if (K === void 0) continue;
        if (G.properties[X] = K, !W) Z.push(X)
    }
    if (Z.length) G.required = Z;
    let J = gy5(A, Q);
    if (J !== void 0) G.additionalProperties = J;
    return G
}

