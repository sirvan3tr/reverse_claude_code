function fm5(A, Q, B, G) {
    if (G && A.length > 0) return {
        behavior: "ask",
        message: "Commands that change directories and write via output redirection require explicit approval to ensure paths are evaluated correctly. For security, Claude Code cannot automatically determine the final working directory when 'cd' is used in compound commands.",
        decisionReason: {
            type: "other",
            reason: "Compound command contains cd with output redirection - manual approval required to prevent path resolution bypass"
        }
    };
    for (let {
            target: Z
        }
        of A) {
        if (Z === "/dev/null") continue;
        let {
            allowed: Y,
            resolvedPath: J,
            decisionReason: X
        } = Mk2(Z, Q, B, "create");
        if (!Y) {
            let I = Array.from(uHA(B)),
                W = Lk2(I),
                K = X?.type === "other" ? X.reason : X?.type === "rule" ? `Output redirection to '${J}' was blocked by a deny rule.` : `Output redirection to '${J}' was blocked. For security, Claude Code may only write to files in the allowed working directories for this session: ${W}.`;
            if (X?.type === "rule") return {
                behavior: "deny",
                message: K,
                decisionReason: X
            };
            return {
                behavior: "ask",
                message: K,
                blockedPath: J,
                suggestions: [{
                    type: "addDirectories",
                    directories: [Ah(J)],
                    destination: "session"
                }]
            }
        }
    }
    return {
        behavior: "passthrough",
        message: "No unsafe redirections found"
    }
}

