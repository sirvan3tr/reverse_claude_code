function u63(A) {
    h63(A);
    let Q = WCB.get(A);
    if (Q === void 0) Q = g63(A);
    return Q++, WCB.set(A, Q), String(Q)
}

