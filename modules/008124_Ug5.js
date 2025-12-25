async function Ug5(A, Q, B, G) {
    let Z = A.filter((Y) => !Y.isMcp);
    if (Z.length < 1) return 0;
    return await _yA(Z, Q, B, G)
}

