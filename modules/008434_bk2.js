function bk2(A, Q, B, G) {
    let Z = LE0(A, Q);
    if (Z.behavior !== "passthrough") return Z;
    let Y = fk2(A, Q, G);
    if (Y.behavior === "deny" || Y.behavior === "ask") return Y;
    if (!F0(process.env.CLAUDE_CODE_DISABLE_COMMAND_INJECTION_CHECK)) {
        let X = qd(A.command);
        if (X.behavior !== "passthrough") {
            let I = {
                type: "other",
                reason: X.behavior === "ask" && X.message ? X.message : "This command contains patterns that could pose security risks and requires approval"
            };
            return {
                behavior: "ask",
                message: iK(M9.name, I),
                decisionReason: I,
                suggestions: []
            }
        }
    }
    if (Y.behavior === "allow") return Y;
    let J = B?.commandPrefix ? im5(B.commandPrefix) : UE0(A.command);
    return {
        ...Y,
        suggestions: J
    }
}

