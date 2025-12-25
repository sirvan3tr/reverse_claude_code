function mP3(A, Q) {
    let B = {},
        G = A._zod.def;
    for (let Z in Q) {
        if (!(Z in G.shape)) throw Error(`Unrecognized key: "${Z}"`);
        if (!Q[Z]) continue;
        B[Z] = G.shape[Z]
    }
    return rN(A, {
        ...A._zod.def,
        shape: B,
        checks: []
    })
}

