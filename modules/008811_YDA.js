function YDA(A) {
    let Q = jA();
    if (!Q.existsSync(A)) return !1;
    let B = Q.statSync(A);
    if (!B.isFile() || B.size === 0) return !1;
    try {
        return Ao5(A, Bo5.X_OK), !0
    } catch {
        return !1
    }
}

