function CJA(A, Q, B) {
    let G = pg(A, Q);
    if (!G) return null;
    let Z = {
            ...G,
            ...B,
            id: Q
        },
        Y = rn1(A, Q);
    return HCB(Y, JSON.stringify(Z, null, 2)), FCB(), Z
}

