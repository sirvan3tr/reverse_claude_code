function cA7({
    message: A,
    messages: Q,
    addMargin: B,
    tools: G,
    commands: Z,
    verbose: Y,
    erroredToolUseIDs: J,
    inProgressToolUseIDs: X,
    resolvedToolUseIDs: I,
    progressMessagesForMessage: W,
    shouldAnimate: K,
    shouldShowDot: V,
    style: H,
    width: D,
    isTranscriptMode: F,
    onOpenRateLimitOptions: E,
    isActiveCollapsedGroup: z,
    isUserContinuation: $ = !1
}) {
    switch (A.type) {
        case "attachment":
            return J5.createElement(so2, {
                addMargin: B,
                attachment: A.attachment,
                verbose: Y
            });
        case "assistant":
            return J5.createElement(T, {
                flexDirection: "column",
                width: "100%"
            }, A.message.content.map((L, N) => J5.createElement(iA7, {
                key: N,
                param: L,
                addMargin: B,
                tools: G,
                commands: Z,
                verbose: Y,
                erroredToolUseIDs: J,
                inProgressToolUseIDs: X,
                resolvedToolUseIDs: I,
                progressMessagesForMessage: W,
                shouldAnimate: K,
                shouldShowDot: V,
                width: D,
                inProgressToolCallCount: X.size,
                isTranscriptMode: F,
                messages: Q,
                onOpenRateLimitOptions: E
            })));
        case "user": {
            let L = 0;
            return J5.createElement(T, {
                flexDirection: "column",
                width: "100%"
            }, A.message.content.map((N, M) => {
                let R;
                if (N.type === "image") R = A.imagePasteIds?.[L], L++;
                return J5.createElement(lA7, {
                    key: M,
                    message: A,
                    addMargin: B,
                    tools: G,
                    progressMessagesForMessage: W,
                    param: N,
                    style: H,
                    verbose: Y,
                    imageIndex: R ?? L,
                    isUserContinuation: $,
                    messages: Q
                })
            }))
        }
        case "system":
            if (A.subtype === "compact_boundary") return J5.createElement(Gr2, null);
            if (A.subtype === "local_command") return J5.createElement(L4A, {
                addMargin: B,
                param: {
                    type: "text",
                    text: A.content
                },
                verbose: Y
            });
            return J5.createElement(Qr2, {
                message: A,
                addMargin: B,
                verbose: Y
            });
        case "grouped_tool_use":
            return J5.createElement(Yr2, {
                message: A,
                tools: G,
                normalizedMessages: Q,
                resolvedToolUseIDs: I,
                erroredToolUseIDs: J,
                inProgressToolUseIDs: X,
                shouldAnimate: K
            });
        case "collapsed_read_search":
            return J5.createElement(Fr2, {
                message: A,
                resolvedToolUseIDs: I,
                erroredToolUseIDs: J,
                inProgressToolUseIDs: X,
                shouldAnimate: K,
                verbose: Y,
                tools: G,
                normalizedMessages: Q,
                isActiveGroup: z
            })
    }
}

