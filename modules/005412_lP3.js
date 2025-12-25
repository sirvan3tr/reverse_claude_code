function lP3(A, Q, B) {
    let G = Q._zod.def.shape,
        Z = {
            ...G
        };
    if (B)
        for (let Y in B) {
            if (!(Y in G)) throw Error(`Unrecognized key: "${Y}"`);
            if (!B[Y]) continue;
            Z[Y] = A ? new A({
                type: "optional",
                innerType: G[Y]
            }) : G[Y]
        } else
            for (let Y in G) Z[Y] = A ? new A({
                type: "optional",
                innerType: G[Y]
            }) : G[Y];
    return rN(Q, {
        ...Q._zod.def,
        shape: Z,
        checks: []
    })
}

