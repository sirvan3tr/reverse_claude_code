function iA7({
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
    width: V,
    inProgressToolCallCount: H,
    isTranscriptMode: D,
    messages: F,
    onOpenRateLimitOptions: E
}) {
    switch (A.type) {
        case "tool_use":
            return J5.createElement(wi2, {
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
                inProgressToolCallCount: H,
                messages: F
            });
        case "text":
            return J5.createElement(Fo2, {
                param: A,
                addMargin: Q,
                shouldShowDot: K,
                width: V,
                onOpenRateLimitOptions: E
            });
        case "redacted_thinking":
            if (!D && !Z) return null;
            return J5.createElement(no2, {
                addMargin: Q
            });
        case "thinking":
            if (!D && !Z) return null;
            return J5.createElement(lo2, {
                addMargin: Q,
                param: A,
                isTranscriptMode: D,
                verbose: Z
            });
        default:
            return t(Error(`Unable to render message type: ${A.type}`)), null
    }
}

