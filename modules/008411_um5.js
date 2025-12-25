function um5(A, Q) {
    let B = A.trim(),
        [G] = B.split(/\s+/);
    if (!G) return {
        behavior: "passthrough",
        message: "Base command not found"
    };
    if (Q.mode === "acceptEdits" && gm5(G)) return {
        behavior: "allow",
        updatedInput: {
            command: A
        },
        decisionReason: {
            type: "mode",
            mode: "acceptEdits"
        }
    };
    return {
        behavior: "passthrough",
        message: `No mode-specific handling for '${G}' in ${Q.mode} mode`
    }
}

