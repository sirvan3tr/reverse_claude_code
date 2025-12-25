function vd2(A, Q) {
    if (!Q) return A;
    return A.map((B) => {
        if (B.type === "user") return {
            ...B,
            sourceToolUseID: Q
        };
        return B
    })
}

