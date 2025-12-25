function or2(A, Q, B) {
    if (A.length + 3 + Q.length > B) return {
        shouldSplit: !0,
        truncatedModel: r5(A, B),
        truncatedBilling: r5(Q, B)
    };
    return {
        shouldSplit: !1,
        truncatedModel: r5(A, Math.max(B - Q.length - 3, 10)),
        truncatedBilling: Q
    }
}

