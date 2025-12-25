function Yt2() {
    let [{
        queuedCommands: A
    }] = LQ();
    if (A.length === 0) return null;
    let Q = GX(A.map((B) => f0({
        content: B.value
    })));
    return T4A.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, Q.map((B, G) => T4A.createElement(Gt2, {
        key: G,
        isFirst: G === 0
    }, T4A.createElement(RS, {
        message: B,
        messages: [],
        addMargin: !1,
        tools: [],
        commands: [],
        verbose: !1,
        erroredToolUseIDs: Yw0,
        inProgressToolUseIDs: Yw0,
        resolvedToolUseIDs: Yw0,
        progressMessagesForMessage: [],
        shouldAnimate: !1,
        shouldShowDot: !1,
        isTranscriptMode: !1,
        isStatic: !0
    }))))
}
