function dP3(A, Q) {
    let B = {
            ...A._zod.def.shape
        },
        G = A._zod.def;
    for (let Z in Q) {
        if (!(Z in G.shape)) throw Error(`Unrecognized key: "${Z}"`);
        if (!Q[Z]) continue;
        delete B[Z]
    }
    return rN(A, {
        ...A._zod.def,
        shape: B,
        checks: []
    })
}

