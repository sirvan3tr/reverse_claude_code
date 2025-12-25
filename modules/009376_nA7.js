function nA7(A, Q) {
    if (A.message.uuid !== Q.message.uuid) return !1;
    if (A.isStatic && Q.isStatic) return !0;
    return !1
}
