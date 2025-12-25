function DC9(A) {
    var Q = this.__data__,
        B = pp(Q, A);
    if (B < 0) return !1;
    var G = Q.length - 1;
    if (B == G) Q.pop();
    else HC9.call(Q, B, 1);
    return --this.size, !0
}
