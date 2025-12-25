function fu5(A, Q) {
    if (Q.length !== 1) throw Error("hasUnescapedChar only works with single characters");
    let B = 0;
    while (B < A.length) {
        if (A[B] === "\\" && B + 1 < A.length) {
            B += 2;
            continue
        }
        if (A[B] === Q) return !0;
        B++
    }
    return !1
}

