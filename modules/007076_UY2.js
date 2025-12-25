function UY2(A, Q) {
    try {
        dR(Q, JSON.stringify(A, null, 2))
    } catch (B) {
        t(B instanceof Error ? B : Error(String(B)))
    }
}
