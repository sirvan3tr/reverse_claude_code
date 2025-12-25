function YKA(A) {
    let {
        servers: Q
    } = $W("enterprise"), {
        servers: B
    } = $W("user"), {
        servers: G
    } = $W("project"), {
        servers: Z
    } = $W("local");
    if (Q[A]) return Q[A];
    if (Z[A]) return Z[A];
    if (G[A]) return G[A];
    if (B[A]) return B[A];
    return null
}
