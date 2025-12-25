function qNA(A, Q) {
    if (Q <= 0) return A.split(`
`).length;
    let B = 0;
    for (let G of A.split(`
`)) {
        let Z = R3(G);
        B += Z === 0 ? 1 : Math.ceil(Z / Q)
    }
    return B
}
