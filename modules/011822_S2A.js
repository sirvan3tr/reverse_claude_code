function S2A(A, Q, B) {
    if (typeof A.getPath !== "function") return {
        behavior: "ask",
        message: `Claude requested permissions to use ${A.name}, but you haven't granted it yet.`
    };
    let G = A.getPath(Q),
        Z = kt(G);
    for (let K of Z) {
        let V = wF(K, B, "edit", "deny");
        if (V) return {
            behavior: "deny",
            message: `Permission to edit ${G} has been denied.`,
            decisionReason: {
                type: "rule",
                rule: V
            }
        }
    }
    let Y = q4(G),
        J = CX7(Y, Q);
    if (J.behavior !== "passthrough") return J;
    let X = EE0(G);
    if (!X.safe) return {
        behavior: "ask",
        message: X.message,
        decisionReason: {
            type: "other",
            reason: X.message
        }
    };
    for (let K of Z) {
        let V = wF(K, B, "edit", "ask");
        if (V) return {
            behavior: "ask",
            message: `Claude requested permissions to write to ${G}, but you haven't granted it yet.`,
            decisionReason: {
                type: "rule",
                rule: V
            }
        }
    }
    let I = AS(G, B);
    if (B.mode === "acceptEdits" && I) return {
        behavior: "allow",
        updatedInput: Q,
        decisionReason: {
            type: "mode",
            mode: B.mode
        }
    };
    let W = wF(G, B, "edit", "allow");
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
        message: `Claude requested permissions to write to ${G}, but you haven't granted it yet.`,
        suggestions: jX1(G, "write", B),
        decisionReason: !I ? {
            type: "workingDir",
            reason: "Path is outside allowed working directories"
        } : void 0
    }
}

