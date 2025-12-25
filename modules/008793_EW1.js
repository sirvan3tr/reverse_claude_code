function EW1(A) {
    if (A <= 1) return !1;
    try {
        return process.kill(A, 0), !0
    } catch {
        return !1
    }
}

