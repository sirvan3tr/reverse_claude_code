async function $k2(A, Q) {
    if (wk2(A.command)) {
        let Y = qd(A.command),
            J = {
                type: "other",
                reason: Y.behavior === "ask" && Y.message ? Y.message : "This command uses shell operators that require approval for safety"
            };
        return {
            behavior: "ask",
            message: iK(M9.name, J),
            decisionReason: J
        }
    }
    let B = await bX1.parse(A.command);
    if (!B) return {
        behavior: "passthrough",
        message: "Failed to parse command"
    };
    let G = B.getPipeSegments();
    if (G.length <= 1) return {
        behavior: "passthrough",
        message: "No pipes found in command"
    };
    let Z = await Promise.all(G.map((Y) => Om5(Y)));
    return Lm5(A, Z, Q)
}
