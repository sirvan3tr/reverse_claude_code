async function uy2(A, Q, B) {
    let G = A.filter((Z) => !Z.isMcp);
    if (G.length === 0) return 0;
    return _yA(G, Q, B)
}
