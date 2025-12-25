function DY2(A, Q, B, G) {
    return {
        type: "system",
        subtype: "api_error",
        level: "error",
        cause: A.cause instanceof Error ? A.cause : void 0,
        error: A,
        retryInMs: Q,
        retryAttempt: B,
        maxRetries: G,
        timestamp: new Date().toISOString(),
        uuid: U_()
    }
}

