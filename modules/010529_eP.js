function eP(A, Q, B, G) {
    return {
        type: "system",
        subtype: "informational",
        content: A,
        isMeta: !1,
        timestamp: new Date().toISOString(),
        uuid: U_(),
        toolUseID: B,
        level: Q,
        ...G && {
            preventContinuation: G
        }
    }
}

