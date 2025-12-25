function zi5(A) {
    if (A.length > Fi5) return !1;
    let Q;
    try {
        Q = new URL(A)
    } catch {
        return !1
    }
    if (Q.username || Q.password) return !1;
    if (Q.hostname.split(".").length < 2) return !1;
    return !0
}
