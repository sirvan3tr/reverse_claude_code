function Sc2(A, Q, B) {
    if (B === Q) return A;
    return A.map((G) => {
        let Z = TW.join(Q, G);
        return TW.relative(B, Z)
    })
}

