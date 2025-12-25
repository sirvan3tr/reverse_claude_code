function us5(A, Q) {
    if (A.size !== Q.size) return !1;
    for (let [B, G] of A) {
        let Z = Q.get(B);
        if (!Z) return !1;
        if (G.added !== Z.added || G.removed !== Z.removed || G.isBinary !== Z.isBinary) return !1
    }
    return !0
}

