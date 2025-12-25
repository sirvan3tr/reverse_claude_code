function tA2(A) {
    let Q = sA2.get(A);
    if (!Q) Q = Gi(async (B, G, Z) => await Rs3(A, B, G, Z)), sA2.set(A, Q);
    return Q
}
