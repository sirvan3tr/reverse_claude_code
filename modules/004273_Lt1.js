function Lt1(A) {
    if (A.endsWith("*")) return !0;
    for (let Q of qt1)
        if (Q.test(A)) return !1;
    for (let Q of wt1)
        if (Q.test(A)) return !0;
    return !1
}

