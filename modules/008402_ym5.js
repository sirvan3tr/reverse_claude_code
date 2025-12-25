function ym5(A, Q, B, G, Z) {
    let Y = FE0[A],
        J = Y(Q),
        X = Rk2[A],
        I = xm5[A];
    if (I && !I(Q)) return {
        behavior: "ask",
        message: `${A} with flags requires manual approval to ensure path safety. For security, Claude Code cannot automatically validate ${A} commands that use flags, as some flags like --target-directory=PATH can bypass path validation.`,
        decisionReason: {
            type: "other",
            reason: `${A} command with flags requires manual approval`
        }
    };
    if (Z && X !== "read") return {
        behavior: "ask",
        message: "Commands that change directories and perform write operations require explicit approval to ensure paths are evaluated correctly. For security, Claude Code cannot automatically determine the final working directory when 'cd' is used in compound commands.",
        decisionReason: {
            type: "other",
            reason: "Compound command contains cd with write operation - manual approval required to prevent path resolution bypass"
        }
    };
    for (let W of J) {
        let {
            allowed: K,
            resolvedPath: V,
            decisionReason: H
        } = Mk2(W, B, G, X);
        if (!K) {
            let D = Array.from(uHA(G)),
                F = Lk2(D),
                E = H?.type === "other" ? H.reason : `${A} in '${V}' was blocked. For security, Claude Code may only ${Sm5[A]} the allowed working directories for this session: ${F}.`;
            if (H?.type === "rule") return {
                behavior: "deny",
                message: E,
                decisionReason: H
            };
            return {
                behavior: "ask",
                message: E,
                blockedPath: V,
                decisionReason: H
            }
        }
    }
    return {
        behavior: "passthrough",
        message: `Path validation passed for ${A} command`
    }
}

