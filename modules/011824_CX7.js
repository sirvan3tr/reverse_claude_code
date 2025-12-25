function CX7(A, Q) {
    if (TK9(A)) return {
        behavior: "allow",
        updatedInput: Q,
        decisionReason: {
            type: "other",
            reason: "Plan files for current session are allowed for writing"
        }
    };
    if (HX7(A)) return {
        behavior: "allow",
        updatedInput: Q,
        decisionReason: {
            type: "other",
            reason: "Scratchpad files for current session are allowed for writing"
        }
    };
    return {
        behavior: "passthrough",
        message: ""
    }
}

