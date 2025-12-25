function LxB(A, Q) {
    let B = A.headers.get(Q);
    if (!B) return;
    let G = Number(B);
    if (Number.isNaN(G)) return;
    return G
}
