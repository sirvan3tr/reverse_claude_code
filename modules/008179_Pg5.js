function Pg5(A) {
    if (A instanceof F9) {
        let Q = A.error;
        if (Q?.error?.message) return Q.error.message
    }
    return A instanceof Error ? A.message : String(A)
}

