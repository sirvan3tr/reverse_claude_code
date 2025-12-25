function pA7({
    content: A,
    tools: Q,
    normalizedMessages: B,
    resolvedToolUseIDs: G,
    erroredToolUseIDs: Z,
    inProgressToolUseIDs: Y,
    shouldAnimate: J,
    theme: X
}) {
    let I = Q.find((R) => R.name === A.name);
    if (!I) return null;
    let W = G.has(A.id),
        K = Z.has(A.id),
        V = Y.has(A.id),
        H = B.find((R) => R.type === "user" && R.message.content.some((j) => j.type === "tool_result" && j.tool_use_id === A.id)),
        D = H?.type === "user" ? H.toolUseResult : void 0,
        F = I.outputSchema?.safeParse(D),
        E = F?.success ? F.data : void 0,
        z = I.inputSchema.safeParse(A.input),
        $ = z.success ? z.data : void 0,
        L = I.userFacingName($),
        N = $ ? I.renderToolUseMessage($, {
            theme: X,
            verbose: !1
        }) : null,
        M = I.name === T3 && $?.file_path ? JIA($.file_path) : null;
    return vW.default.createElement(T, {
        key: A.id,
        flexDirection: "column",
        marginTop: 1
    }, vW.default.createElement(T, {
        flexDirection: "row"
    }, vW.default.createElement(C4A, {
        shouldAnimate: J && V,
        isUnresolved: !W,
        isError: K
    }), vW.default.createElement(C, {
        bold: !0
    }, L), M && vW.default.createElement(C, null, " ", vW.default.createElement(C, {
        dimColor: !0
    }, M)), N && !M && vW.default.createElement(C, null, "(", N, ")")), W && !K && E !== void 0 && vW.default.createElement(T, null, I.renderToolResultMessage(E, [], {
        verbose: !1,
        tools: Q,
        theme: X
    })))
}

