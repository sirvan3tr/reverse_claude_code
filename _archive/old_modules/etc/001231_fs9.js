function fs9(A) {
    return function(Q) {
        Q = U8A(Q);
        var B = juA(Q) ? Qt0(Q) : void 0,
            G = B ? B[0] : Q.charAt(0),
            Z = B ? ps0(B, 1).join("") : Q.slice(1);
        return G[A]() + Z
    }
}
