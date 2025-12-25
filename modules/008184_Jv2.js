function Jv2({
    error: A,
    model: Q,
    messageCount: B,
    messageTokens: G,
    durationMs: Z,
    durationMsIncludingRetries: Y,
    attempt: J,
    requestId: X,
    didFallBackToNonStreaming: I,
    promptCategory: W,
    headers: K,
    queryTracking: V,
    querySource: H,
    llmSpan: D
}) {
    let F = void 0;
    if (A instanceof F9 && A.headers) F = SF0(A.headers);
    else if (K) F = SF0(K);
    let E = Pg5(A),
        z = A instanceof F9 ? String(A.status) : void 0,
        $ = WY2(A),
        L = BSA(A);
    if (L) {
        let M = L.isSSLError ? " (SSL error)" : "";
        k(`Connection error details: code=${L.code}${M}, message=${L.message}`, {
            level: "error"
        })
    }
    t(A), n("tengu_api_error", {
        model: Q,
        error: E,
        status: z,
        errorType: $,
        messageCount: B,
        messageTokens: G,
        durationMs: Z,
        durationMsIncludingRetries: Y,
        attempt: J,
        provider: wj(),
        requestId: X || void 0,
        didFallBackToNonStreaming: I,
        ...W ? {
            promptCategory: W
        } : {},
        ...F ? {
            gateway: F
        } : {},
        ...V ? {
            queryChainId: V.chainId,
            queryDepth: V.depth
        } : {},
        ...H ? {
            querySource: H
        } : {},
        ...xF0()
    }), VD("api_error", {
        model: Q,
        error: E,
        status_code: String(z),
        duration_ms: String(Z),
        attempt: String(J)
    }), ZV0(D, {
        success: !1,
        statusCode: z ? parseInt(z) : void 0,
        error: E,
        attempt: J
    });
    let N = AE1();
    if (N?.isTeleported && !N.hasLoggedFirstMessage) n("tengu_teleport_first_message_error", {
        session_id: N.sessionId,
        error_type: $
    }), QE1()
}

