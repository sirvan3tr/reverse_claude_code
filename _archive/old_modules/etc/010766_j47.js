async function j47(A, Q, B) {
    let G = A.filter((Z) => Z.isMcp);
    if (G.length === 0) return null;
    if (yY()) return null;
    try {
        let {
            mcpToolTokens: Z,
            mcpToolDetails: Y
        } = await jyA(A, Q, B);
        if (Z <= QFA) return null;
        let J = new Map;
        for (let W of Y) {
            let V = W.name.split("__")[1] || "unknown",
                H = J.get(V) || {
                    count: 0,
                    tokens: 0
                };
            J.set(V, {
                count: H.count + 1,
                tokens: H.tokens + W.tokens
            })
        }
        let X = Array.from(J.entries()).sort((W, K) => K[1].tokens - W[1].tokens),
            I = X.slice(0, 5).map(([W, K]) => `${W}: ${K.count} tools (~${K.tokens.toLocaleString()} tokens)`);
        if (X.length > 5) I.push(`(${X.length-5} more servers)`);
        return {
            type: "mcp_tools",
            severity: "warning",
            message: `Large MCP tools context (~${Z.toLocaleString()} tokens > ${QFA.toLocaleString()})`,
            details: I,
            currentValue: Z,
            threshold: QFA
        }
    } catch (Z) {
        let Y = G.reduce((J, X) => {
            let I = (X.name?.length || 0) + X.description.length;
            return J + iG(I.toString())
        }, 0);
        if (Y <= QFA) return null;
        return {
            type: "mcp_tools",
            severity: "warning",
            message: `Large MCP tools context (~${Y.toLocaleString()} tokens estimated > ${QFA.toLocaleString()})`,
            details: [`${G.length} MCP tools detected (token count estimated)`],
            currentValue: Y,
            threshold: QFA
        }
    }
}
