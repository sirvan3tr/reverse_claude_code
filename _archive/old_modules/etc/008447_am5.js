function am5(A, Q) {
    let B = A.command.trim(),
        {
            matchingDenyRules: G,
            matchingAskRules: Z
        } = NE0(A, Q, "prefix");
    if (G[0] !== void 0) return {
        behavior: "deny",
        message: `Permission to use ${M9.name} with command ${B} has been denied.`,
        decisionReason: {
            type: "rule",
            rule: G[0]
        }
    };
    if (Z[0] !== void 0) return {
        behavior: "ask",
        message: iK(M9.name),
        decisionReason: {
            type: "rule",
            rule: Z[0]
        }
    };
    return {
        behavior: "allow",
        updatedInput: A,
        decisionReason: {
            type: "other",
            reason: "Auto-allowed with sandbox (autoAllowBashIfSandboxed enabled)"
        }
    }
}
