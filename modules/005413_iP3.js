function iP3(A, Q, B) {
    let G = Q._zod.def.shape,
        Z = {
            ...G
        };
    if (B)
        for (let Y in B) {
            if (!(Y in Z)) throw Error(`Unrecognized key: "${Y}"`);
            if (!B[Y]) continue;
            Z[Y] = new A({
                type: "nonoptional",
                innerType: G[Y]
            })
        } else
            for (let Y in G) Z[Y] = new A({
                type: "nonoptional",
                innerType: G[Y]
            });
    return rN(Q, {
        ...Q._zod.def,
        shape: Z,
        checks: []
    })
}

