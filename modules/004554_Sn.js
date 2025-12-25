function Sn(A, Q, B) {
    let {
        parameterPath: G,
        mapper: Z
    } = Q, Y;
    if (typeof G === "string") G = [G];
    if (Array.isArray(G)) {
        if (G.length > 0)
            if (Z.isConstant) Y = Z.defaultValue;
            else {
                let J = VvB(A, G);
                if (!J.propertyFound && B) J = VvB(B, G);
                let X = !1;
                if (!J.propertyFound) X = Z.required || G[0] === "options" && G.length === 2;
                Y = X ? Z.defaultValue : J.propertyValue
            }
    } else {
        if (Z.required) Y = {};
        for (let J in G) {
            let X = Z.type.modelProperties[J],
                I = G[J],
                W = Sn(A, {
                    parameterPath: I,
                    mapper: X
                }, B);
            if (W !== void 0) {
                if (!Y) Y = {};
                Y[J] = W
            }
        }
    }
    return Y
}

