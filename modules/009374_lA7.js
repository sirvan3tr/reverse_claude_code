function lA7({
    message: A,
    addMargin: Q,
    tools: B,
    progressMessagesForMessage: G,
    param: Z,
    style: Y,
    verbose: J,
    imageIndex: X,
    isUserContinuation: I,
    messages: W
}) {
    let {
        columns: K
    } = KB();
    switch (Z.type) {
        case "text":
            return J5.createElement(L4A, {
                addMargin: Q,
                param: Z,
                verbose: J,
                thinkingMetadata: A.thinkingMetadata
            });
        case "image":
            return J5.createElement(po2, {
                imageId: X,
                addMargin: Q && !I
            });
        case "tool_result":
            return J5.createElement(Ei2, {
                param: Z,
                message: A,
                messages: W,
                progressMessagesForMessage: G,
                style: Y,
                tools: B,
                verbose: J,
                width: K - 5
            });
        default:
            return
    }
}

