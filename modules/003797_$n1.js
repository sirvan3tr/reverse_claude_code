function $n1(A, Q) {
    if (A.startsWith("//")) return A.slice(1);
    if (A.startsWith("/") && !A.startsWith("//")) {
        let B = HJA(Q);
        return Un1(B, A.slice(1))
    }
    return A
}

