function L$0(A, Q) {
    if (!A || typeof A !== "object" || !("op" in A)) return !1;
    return Q ? A.op === Q : !0
}
