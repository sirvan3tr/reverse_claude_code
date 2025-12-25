function E91(A, Q = K_A) {
    try {
        return jA().statSync(A).size <= Q
    } catch {
        return !1
    }
}
