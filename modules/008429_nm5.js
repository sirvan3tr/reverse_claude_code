function nm5(A, Q) {
    let B = p9A(A);
    if (!B) return null;
    try {
        if (fV(A).length > 1) return null
    } catch {
        return null
    }
    let {
        server: G,
        toolName: Z
    } = B;
    if (!vk2(G) || !vk2(Z)) return {
        behavior: "deny",
        message: "Invalid MCP server or tool name. Names must contain only letters, numbers, hyphens, and underscores.",
        decisionReason: {
            type: "other",
            reason: "Security: Invalid characters in MCP identifier"
        }
    };
    let Y = `mcp__${G}__${Z}`,
        J = {
            name: Y
        },
        X = RE0(Q, J);
    if (X) return {
        behavior: "deny",
        message: `MCP tool ${G}/${Z} has been denied`,
        decisionReason: {
            type: "rule",
            rule: X
        }
    };
    let I = _E0(Q, J);
    if (I) return {
        behavior: "ask",
        message: iK(Y),
        decisionReason: {
            type: "rule",
            rule: I
        },
        suggestions: kk2(Y)
    };
    let W = ME0(Q, J);
    if (W) return {
        behavior: "allow",
        updatedInput: {
            command: A
        },
        decisionReason: {
            type: "rule",
            rule: W
        }
    };
    return {
        behavior: "ask",
        message: iK(Y),
        decisionReason: {
            type: "other",
            reason: "MCP tool requires permission"
        },
        suggestions: kk2(Y)
    }
}

