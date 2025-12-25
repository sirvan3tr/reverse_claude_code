function sI(A, Q) {
    try {
        return {
            success: !0,
            tokens: typeof Q === "function" ? G5A.parse(A, Q) : G5A.parse(A, Q)
        }
    } catch (B) {
        if (B instanceof Error) t(B);
        return {
            success: !1,
            error: B instanceof Error ? B.message : "Unknown parse error"
        }
    }
}

