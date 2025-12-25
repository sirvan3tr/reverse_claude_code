function Wv(A, Q) {
    let B = new Set(Q.map((Z) => Z.endCode)),
        G = new Set(A.map((Z) => Z.code));
    return [...t1A(A.filter((Z) => !B.has(Z.endCode))), ...Q.filter((Z) => !G.has(Z.code))]
}
