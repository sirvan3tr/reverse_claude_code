function br3(A) {
    if (!A) return !1;
    try {
        let Q = new URL(A);
        return Q.protocol === "https:" && Q.pathname !== "/"
    } catch (Q) {
        return !1
    }
}
