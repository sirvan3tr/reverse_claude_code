function Lw9(A, Q) {
    var B, G = -1,
        Z = A.length;
    while (++G < Z) {
        var Y = Q(A[G]);
        if (Y !== void 0) B = B === void 0 ? Y : B + Y
    }
    return B
}
