function Yr2({
    message: A,
    tools: Q,
    normalizedMessages: B,
    resolvedToolUseIDs: G,
    erroredToolUseIDs: Z,
    inProgressToolUseIDs: Y,
    shouldAnimate: J
}) {
    let X = Q.find((V) => V.name === A.toolName);
    if (!X?.renderGroupedToolUse) return null;
    let I = new Map;
    for (let V of A.results)
        for (let H of V.message.content)
            if (H.type === "tool_result") I.set(H.tool_use_id, {
                param: H,
                output: V.toolUseResult
            });
    let W = A.messages.map((V) => {
            let H = V.message.content[0],
                D = I.get(H.id);
            return {
                param: H,
                isResolved: G.has(H.id),
                isError: Z.has(H.id),
                isInProgress: Y.has(H.id),
                progressMessages: pi(B.filter((F) => F.type === "progress" && F.parentToolUseID === H.id)),
                result: D
            }
        }),
        K = W.some((V) => V.isInProgress);
    return X.renderGroupedToolUse(W, {
        shouldAnimate: J && K,
        tools: Q
    })
}
