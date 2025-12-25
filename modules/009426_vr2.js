function vr2(A, Q) {
    for (let B of A)
        if (!Q.has(B)) return !1;
    return !0
}

