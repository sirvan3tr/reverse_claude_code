function YL(A, Q) {
    return A.flatMap((B, G) => G ? [Q(G), B] : [B])
}

