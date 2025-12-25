function cq0(A, Q, B) {
    if (!A) return [];
    return A.map((G) => {
        switch (G.type) {
            case "tool_use": {
                if (typeof G.input !== "string" && !KX(G.input)) throw Error("Tool use input must be a string or object");
                let Z = typeof G.input === "string" ? R5(G.input) ?? {} : G.input;
                if (typeof Z === "object" && Z !== null) {
                    let Y = Q.find((J) => J.name === G.name);
                    if (Y) try {
                        Z = cy2(Y, Z, B)
                    } catch (J) {
                        t(Error("Error normalizing tool input: " + J))
                    }
                }
                return {
                    ...G,
                    input: Z
                }
            }
            case "text":
                if (G.text.trim().length === 0) return n("tengu_empty_model_response", {}), {
                    type: "text",
                    text: XL
                };
                return G;
            case "code_execution_tool_result":
            case "mcp_tool_use":
            case "mcp_tool_result":
            case "container_upload":
            case "server_tool_use":
                return G;
            default:
                return G
        }
    })
}

