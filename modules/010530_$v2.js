function $v2(A, Q, B, G, Z, Y, J, X) {
    return {
        type: "system",
        subtype: "stop_hook_summary",
        hookCount: A,
        hookInfos: Q,
        hookErrors: B,
        preventedContinuation: G,
        stopReason: Z,
        hasOutput: Y,
        level: J,
        timestamp: new Date().toISOString(),
        uuid: U_(),
        toolUseID: X
    }
}

