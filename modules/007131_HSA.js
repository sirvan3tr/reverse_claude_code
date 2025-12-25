function HSA(A, Q) {
    let B = h0(),
        G = {
            type: "queue-operation",
            operation: A,
            timestamp: new Date().toISOString(),
            sessionId: B,
            ...Q !== void 0 && {
                content: Q
            }
        };
    W12(G)
}

