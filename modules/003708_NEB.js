function NEB(A, Q) {
    if (Q.startsWith("*.")) {
        let B = Q.substring(2);
        return A.toLowerCase().endsWith("." + B.toLowerCase())
    }
    return A.toLowerCase() === Q.toLowerCase()
}
