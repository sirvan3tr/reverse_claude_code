function wi2({
    param: A,
    addMargin: Q,
    tools: B,
    commands: G,
    verbose: Z,
    erroredToolUseIDs: Y,
    inProgressToolUseIDs: J,
    resolvedToolUseIDs: X,
    progressMessagesForMessage: I,
    shouldAnimate: W,
    shouldShowDot: K,
    inProgressToolCallCount: V,
    messages: H
}) {
    let D = KB(),
        [F] = A2(),
        z = Ni2()?.[0]?.pendingWorkerRequest;
    if (!B) return t(Error(`Tools array is undefined for tool ${A.name}`)), null;
    let $ = B.find((S) => S.name === A.name);
    if (!$) return t(Error(`Tool ${A.name} not found`)), null;
    let L = X.has(A.id),
        N = !J.has(A.id) && !L,
        M = z?.toolUseId === A.id,
        R = $.inputSchema.safeParse(A.input),
        j = $.userFacingName(R.success ? R.data : void 0),
        P = $.userFacingNameBackgroundColor?.(R.success ? R.data : void 0);
    if (j === "") return null;
    let b = R.success ? ts5($, R.data, {
        theme: F,
        verbose: Z,
        commands: G
    }) : null;
    if (b === null) return null;
    return rF.default.createElement(T, {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: Q ? 1 : 0,
        width: "100%"
    }, rF.default.createElement(T, {
        flexDirection: "column"
    }, rF.default.createElement(T, {
        flexDirection: "row",
        flexWrap: "nowrap",
        minWidth: j.length + (K ? 2 : 0)
    }, K && (N ? rF.default.createElement(T, {
        minWidth: 2
    }, rF.default.createElement(C, {
        dimColor: N
    }, yX)) : rF.default.createElement(C4A, {
        shouldAnimate: W,
        isUnresolved: !L,
        isError: Y.has(A.id)
    })), rF.default.createElement(T, {
        flexShrink: 0
    }, rF.default.createElement(C, {
        bold: !0,
        wrap: "truncate-end",
        backgroundColor: P,
        color: P ? "inverseText" : void 0
    }, j)), b !== "" && rF.default.createElement(T, {
        flexWrap: "nowrap"
    }, rF.default.createElement(C, null, "(", b, ")")), R.success && $.renderToolUseTag && $.renderToolUseTag(R.data)), !L && !N && (M ? rF.default.createElement(k0, {
        height: 1
    }, rF.default.createElement(C, {
        dimColor: !0
    }, "Waiting for permission…")) : es5($, B, H, A.id, I, {
        verbose: Z,
        inProgressToolCallCount: V
    }, D)), !L && N && At5($)))
}

