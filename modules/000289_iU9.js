function iU9(A, Q) {
    return function(B) {
        if (B == null) return !1;
        return B[A] === Q && (Q !== void 0 || (A in Object(B)))
    }
}
