function T99(A, Q, {
    tools: B,
    verbose: G,
    theme: Z
}) {
    if (A.status === "async_launched") {
        let {
            prompt: E
        } = A;
        return n0.createElement(T, {
            flexDirection: "column"
        }, n0.createElement(k0, {
            height: 1
        }, n0.createElement(C, null, "Backgrounded agent", !G && n0.createElement(C, {
            dimColor: !0
        }, " (", n0.createElement(uB, null, n0.createElement(M0, {
            shortcut: "↓",
            action: "manage"
        }), E && n0.createElement(M0, {
            shortcut: "ctrl+o",
            action: "expand"
        })), ")"))), G && E && n0.createElement(k0, null, n0.createElement(IbA, {
            prompt: E,
            theme: Z
        })))
    }
    if (A.status !== "completed") return null;
    let {
        agentId: Y,
        totalDurationMs: J,
        totalToolUseCount: X,
        totalTokens: I,
        usage: W,
        content: K,
        prompt: V
    } = A, D = `Done (${[X===1?"1 tool use":`${X} tool uses`,L3(I)+" tokens",SH(J)].join(" · ")})`, F = TF({
        content: D,
        usage: W
    });
    return n0.createElement(T, {
        flexDirection: "column"
    }, !1, G && V && n0.createElement(k0, null, n0.createElement(IbA, {
        prompt: V,
        theme: Z
    })), G ? n0.createElement(l00, null, Q.map((E) => n0.createElement(k0, {
        key: E.uuid
    }, n0.createElement(RS, {
        message: E.data.message,
        messages: E.data.normalizedMessages,
        addMargin: !1,
        tools: B,
        commands: [],
        verbose: G,
        erroredToolUseIDs: new Set,
        inProgressToolUseIDs: new Set,
        resolvedToolUseIDs: new Set,
        progressMessagesForMessage: Q,
        shouldAnimate: !1,
        shouldShowDot: !1,
        isTranscriptMode: !1,
        isStatic: !0
    })))) : null, G && K && K.length > 0 && n0.createElement(k0, null, n0.createElement(Uq0, {
        content: K,
        theme: Z
    })), n0.createElement(k0, {
        height: 1
    }, n0.createElement(RS, {
        message: F,
        messages: GX([F]),
        addMargin: !1,
        tools: B,
        commands: [],
        verbose: G,
        erroredToolUseIDs: new Set,
        inProgressToolUseIDs: new Set,
        resolvedToolUseIDs: new Set,
        progressMessagesForMessage: [],
        shouldAnimate: !1,
        shouldShowDot: !1,
        isTranscriptMode: !1,
        isStatic: !0
    })))
}

