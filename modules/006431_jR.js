function jR(A, Q) {
    if (!A) return;
    try {
        A(Q)
    } catch (B) {
        k(`Progress callback error: ${B instanceof Error?B.message:String(B)}`, {
            level: "warn"
        })
    }
}
