function eg5(A, Q, B, G, Z, Y, J, X, I) {
    let W = new uyA;
    return Au5(A, Q, B, G, Z, Y, J, X, I, (K) => {
        n("tengu_tool_use_progress", {
            messageID: J,
            toolName: A.name,
            isMcp: A.isMcp ?? !1,
            queryChainId: G.queryTracking?.chainId,
            queryDepth: G.queryTracking?.depth,
            ...I ? {
                mcpServerType: I
            } : {},
            ...X ? {
                requestId: X
            } : {}
        }), W.enqueue({
            message: Cv2({
                toolUseID: K.toolUseID,
                parentToolUseID: Q,
                data: K.data
            })
        })
    }).then((K) => {
        for (let V of K) W.enqueue(V)
    }).catch((K) => {
        W.error(K)
    }).finally(() => {
        W.done()
    }), W
}
