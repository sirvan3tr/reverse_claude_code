function cw9(A, Q) {
    if (Q) return A.slice();
    var B = A.length,
        G = _P0 ? _P0(B) : new A.constructor(B);
    return A.copy(G), G
}
