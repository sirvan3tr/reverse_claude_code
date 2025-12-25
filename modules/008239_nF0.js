function nF0(A, Q) {
    let B = [],
        G = 0;
    for (let Z of Q) {
        if (Z.start > G) B.push({
            text: A.slice(G, Z.start),
            isTrigger: !1,
            start: G
        });
        B.push({
            text: A.slice(Z.start, Z.end),
            isTrigger: !0,
            start: Z.start
        }), G = Z.end
    }
    if (G < A.length) B.push({
        text: A.slice(G),
        isTrigger: !1,
        start: G
    });
    return B
}

