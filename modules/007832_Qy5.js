function Qy5(A, Q, B, G, Z, Y) {
    let J = iG(JSON.stringify(A));
    switch (B.total += J, A.type) {
        case "text":
            if (Q.type === "user" && "text" in A && A.text.includes("local-command-stdout")) B.localCommandOutputs += J;
            else B[Q.type === "user" ? "humanMessages" : "assistantMessages"] += J;
            break;
        case "tool_use": {
            if ("name" in A && "id" in A) {
                let X = A.name || "unknown";
                if (gj2(B.toolRequests, X, J), G.set(A.id, X), X === "Read" && "input" in A && A.input && typeof A.input === "object" && "file_path" in A.input) {
                    let I = String(A.input.file_path);
                    Z.set(A.id, I)
                }
            }
            break
        }
        case "tool_result": {
            if ("tool_use_id" in A) {
                let X = G.get(A.tool_use_id) || "unknown";
                if (gj2(B.toolResults, X, J), X === "Read") {
                    let I = Z.get(A.tool_use_id);
                    if (I) {
                        let W = Y.get(I) || {
                            count: 0,
                            totalTokens: 0
                        };
                        Y.set(I, {
                            count: W.count + 1,
                            totalTokens: W.totalTokens + J
                        })
                    }
                }
            }
            break
        }
        case "image":
        case "server_tool_use":
        case "web_search_tool_result":
        case "search_result":
        case "document":
        case "thinking":
        case "redacted_thinking":
        case "code_execution_tool_result":
        case "mcp_tool_use":
        case "mcp_tool_result":
        case "container_upload":
        case "web_fetch_tool_result":
        case "bash_code_execution_tool_result":
        case "text_editor_code_execution_tool_result":
            B.other += J;
            break
    }
}

