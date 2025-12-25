function I89(A) {
    let Q = jA();
    try {
        if (!Q.existsSync(A)) Q.mkdirSync(A);
        return !0
    } catch (B) {
        return t(B instanceof Error ? B : Error(String(B))), !1
    }
}

