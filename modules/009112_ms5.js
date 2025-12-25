function ms5(A, Q, B) {
    let G = B?.stats ?? null,
        Z = B?.perFileStats ?? new Map;
    if (!gs5(A, G)) return !0;
    if (!us5(Q, Z)) return !0;
    return !1
}

