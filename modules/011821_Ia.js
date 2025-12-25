function Ia(A, Q, B) {
    if (typeof A.getPath !== "function") return {
        behavior: "ask",
        message: `Claude requested permissions to use ${A.name}, but you haven't granted it yet.`
    };
    let G = A.getPath(Q),
        Z = kt(G);
    for (let K of Z)
        if (K.startsWith("\\\\") || K.startsWith("//")) return {
            behavior: "ask",
            message: `Claude requested permissions to read from ${G}, which appears to be a UNC path that could access network resources.`,
            decisionReason: {
                type: "other",
                reason: "UNC path detected (defense-in-depth check)"
            }
        };
    for (let K of Z)
        if (SK9(K)) return {
            behavior: "ask",
            message: `Claude requested permissions to read from ${G}, which contains a suspicious Windows path pattern that requires manual approval.`,
            decisionReason: {
                type: "other",
                reason: "Path contains suspicious Windows-specific patterns (alternate data streams, short names, long path prefixes, or three or more consecutive dots) that require manual verification"
            }
        };
    for (let K of Z) {
        let V = wF(K, B, "read", "deny");
        if (V) return {
            behavior: "deny",
            message: `Permission to read ${G} has been denied.`,
            decisionReason: {
                type: "rule",
                rule: V
            }
        }
    }
    for (let K of Z) {
        let V = wF(K, B, "read", "ask");
        if (V) return {
            behavior: "ask",
            message: `Claude requested permissions to read from ${G}, but you haven't granted it yet.`,
            decisionReason: {
                type: "rule",
                rule: V
            }
        }
    }
    let Y = S2A(A, Q, B);
    if (Y.behavior === "allow") return Y;
    if (AS(G, B)) return {
        behavior: "allow",
        updatedInput: Q,
        decisionReason: {
            type: "mode",
            mode: "default"
        }
    };
    let X = q4(G),
        I = $X7(X, Q);
    if (I.behavior !== "passthrough") return I;
    let W = wF(G, B, "read", "allow");
    if (W) return {
        behavior: "allow",
        updatedInput: Q,
        decisionReason: {
            type: "rule",
            rule: W
        }
    };
    return {
        behavior: "ask",
        message: `Claude requested permissions to read from ${G}, but you haven't granted it yet.`,
        suggestions: jX1(G, "read", B),
        decisionReason: {
            type: "workingDir",
            reason: "Path is outside allowed working directories"
        }
    }
}

