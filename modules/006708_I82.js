function I82(A, Q) {
    if (!A) return Q;
    let B = {
        ...A
    };
    for (let [G, Z] of Object.entries(Q))
        if (!B[G]) B[G] = Z;
        else B[G] = [...B[G] || [], ...Z];
    return B
}
