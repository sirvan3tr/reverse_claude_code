function _C9(A, Q) {
    if (!Q) return !0;
    if (A.length === 0) return !1;
    if (Q.isExclusive) return !A.some((B) => Q.exclude.includes(B));
    else return A.some((B) => Q.include.includes(B))
}

