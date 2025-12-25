function qzB(A) {
    let Q = 0;
    for (let Z of A) Q += Z.length;
    let B = new Uint8Array(Q),
        G = 0;
    for (let Z of A) B.set(Z, G), G += Z.length;
    return B
}

