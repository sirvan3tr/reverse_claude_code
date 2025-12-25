function gB0(A) {
    if (A === "") return !0;
    if (A.length % 4 !== 0) return !1;
    try {
        return atob(A), !0
    } catch {
        return !1
    }
}

