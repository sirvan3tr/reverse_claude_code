function rr2(A) {
    let Q = R4A();
    if (!Q) return [];
    let B = MK1(Q),
        G = [],
        Z = Object.keys(B).sort((Y, J) => dr2.gt(Y, J, {
            loose: !0
        }) ? -1 : 1).slice(0, 3);
    for (let Y of Z) {
        let J = B[Y];
        if (J) G.push(...J)
    }
    return G.slice(0, A)
}
