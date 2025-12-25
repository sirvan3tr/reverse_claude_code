function vo8(A, Q) {
    if (A.length === 0) return {
        width: 0,
        height: 0
    };
    let B = `${Q}|${A}`,
        G = OJB[B];
    if (G) return G;
    let Z = qNA(A, Q),
        J = {
            width: BYA(A),
            height: Z
        };
    return OJB[B] = J, J
}
