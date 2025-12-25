async function Lm5(A, Q, B) {
    if (Q.filter((W) => {
            let K = W.trim();
            return K.startsWith("cd ") || K === "cd"
        }).length > 1) {
        let W = {
            type: "other",
            reason: "Multiple directory changes in one command require approval for clarity"
        };
        return {
            behavior: "ask",
            decisionReason: W,
            message: iK(M9.name, W)
        }
    }
    let Z = new Map;
    for (let W of Q) {
        let K = W.trim();
        if (!K) continue;
        let V = await B({
            ...A,
            command: K
        });
        Z.set(K, V)
    }
    let Y = Array.from(Z.entries()).find(([, W]) => W.behavior === "deny");
    if (Y) {
        let [W, K] = Y;
        return {
            behavior: "deny",
            message: K.behavior === "deny" ? K.message : `Permission denied for: ${W}`,
            decisionReason: {
                type: "subcommandResults",
                reasons: Z
            }
        }
    }
    if (Array.from(Z.values()).every((W) => W.behavior === "allow")) return {
        behavior: "allow",
        updatedInput: A,
        decisionReason: {
            type: "subcommandResults",
            reasons: Z
        }
    };
    let X = [];
    for (let [, W] of Z)
        if (W.behavior !== "allow" && "suggestions" in W && W.suggestions) X.push(...W.suggestions);
    let I = {
        type: "subcommandResults",
        reasons: Z
    };
    return {
        behavior: "ask",
        message: iK(M9.name, I),
        decisionReason: I,
        suggestions: X.length > 0 ? X : void 0
    }
}
