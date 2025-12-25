function ts8(A, Q) {
    A = A.slice(Q);
    for (let G = 1; G < Bl1.length; G++)
        if (A.charCodeAt(G) !== Bl1[G]) return;
    let B = A.indexOf("\x07", htA.length);
    if (B === -1) return;
    return A.slice(0, B + 1)
}

