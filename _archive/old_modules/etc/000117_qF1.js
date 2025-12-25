function qF1(A, Q) {
    if (typeof A != "function" || Q != null && typeof Q != "function") throw TypeError(MC9);
    var B = function() {
        var G = arguments,
            Z = Q ? Q.apply(this, G) : G[0],
            Y = B.cache;
        if (Y.has(Z)) return Y.get(Z);
        var J = A.apply(this, G);
        return B.cache = Y.set(Z, J) || Y, J
    };
    return B.cache = new(qF1.Cache || vt), B
}
