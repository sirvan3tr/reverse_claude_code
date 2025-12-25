function dK1(A, Q, B, G) {
    if (!A.toolDecisions) A.toolDecisions = new Map;
    A.toolDecisions.set(Q, {
        source: G,
        decision: B,
        timestamp: Date.now()
    })
}

