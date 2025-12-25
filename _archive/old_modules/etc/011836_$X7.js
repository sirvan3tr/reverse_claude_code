function $X7(A, Q) {
    let B = Gp(vK(nQ()), "bash-outputs", h0());
    if (A.startsWith(B)) return {
        behavior: "allow",
        updatedInput: Q,
        decisionReason: {
            type: "other",
            reason: "Bash output files from current session are allowed for reading"
        }
    };
    if (WX7(A)) return {
        behavior: "allow",
        updatedInput: Q,
        decisionReason: {
            type: "other",
            reason: "Session memory files are allowed for reading"
        }
    };
    if (KX7(A)) return {
        behavior: "allow",
        updatedInput: Q,
        decisionReason: {
            type: "other",
            reason: "Project directory files are allowed for reading"
        }
    };
    if (TK9(A)) return {
        behavior: "allow",
        updatedInput: Q,
        decisionReason: {
            type: "other",
            reason: "Plan files for current session are allowed for reading"
        }
    };
    let G = e81(),
        Z = G.endsWith(ls) ? G : G + ls;
    if (A === G || A.startsWith(Z)) return {
        behavior: "allow",
        updatedInput: Q,
        decisionReason: {
            type: "other",
            reason: "Tool result files are allowed for reading"
        }
    };
    let Y = W91();
    if (A.startsWith(Y)) return {
        behavior: "allow",
        updatedInput: Q,
        decisionReason: {
            type: "other",
            reason: "Project temp directory files are allowed for reading"
        }
    };
    return {
        behavior: "passthrough",
        message: ""
    }
}
