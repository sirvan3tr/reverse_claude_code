function fm(A, Q, B) {
    return {
        id: A,
        type: Q,
        status: "pending",
        description: B,
        startTime: Date.now(),
        outputFile: Dw(A),
        outputOffset: 0,
        notified: !1
    }
}
