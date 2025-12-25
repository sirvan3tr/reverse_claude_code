function m4A(A, Q, B, G, Z, Y) {
    if (A.type !== "stream_event" && A.type !== "stream_request_start") {
        if (A.type === "tombstone") {
            Y?.(A.message);
            return
        }
        Q(A);
        return
    }
    if (A.type === "stream_request_start") {
        G("requesting");
        return
    }
    if (A.event.type === "message_stop") {
        G("tool-use"), Z(() => []);
        return
    }
    switch (A.event.type) {
        case "content_block_start":
            switch (A.event.content_block.type) {
                case "thinking":
                case "redacted_thinking":
                    G("thinking");
                    return;
                case "text":
                    G("responding");
                    return;
                case "tool_use": {
                    G("tool-input");
                    let J = A.event.content_block,
                        X = A.event.index;
                    Z((I) => [...I, {
                        index: X,
                        contentBlock: J,
                        unparsedToolInput: ""
                    }]);
                    return
                }
                case "server_tool_use":
                case "web_search_tool_result":
                case "code_execution_tool_result":
                case "mcp_tool_use":
                case "mcp_tool_result":
                case "container_upload":
                case "web_fetch_tool_result":
                case "bash_code_execution_tool_result":
                case "text_editor_code_execution_tool_result":
                    G("tool-input");
                    return
            }
            break;
        case "content_block_delta":
            switch (A.event.delta.type) {
                case "text_delta":
                    B(A.event.delta.text);
                    return;
                case "input_json_delta": {
                    let J = A.event.delta.partial_json,
                        X = A.event.index;
                    B(J), Z((I) => {
                        let W = I.find((K) => K.index === X);
                        if (!W) return I;
                        return [...I.filter((K) => K !== W), {
                            ...W,
                            unparsedToolInput: W.unparsedToolInput + J
                        }]
                    });
                    return
                }
                case "thinking_delta":
                    B(A.event.delta.thinking);
                    return;
                case "signature_delta":
                    B(A.event.delta.signature);
                    return;
                default:
                    return
            }
        case "message_delta":
            G("responding");
            return;
        default:
            G("responding");
            return
    }
}

