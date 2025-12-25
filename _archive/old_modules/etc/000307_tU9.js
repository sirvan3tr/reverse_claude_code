function tU9(A, Q) {
    if (HG(A)) return !1;
    var B = typeof A;
    if (B == "number" || B == "symbol" || B == "boolean" || A == null || z8A(A)) return !0;
    return sU9.test(A) || !rU9.test(A) || Q != null && A in Object(Q)
}
