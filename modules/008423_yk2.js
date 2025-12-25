function yk2(A, Q) {
    let B = fV(A.command);
    for (let G of B) {
        let Z = G.trim();
        if (Z.split(/\s+/)[0] !== "sed") continue;
        let J = Q.mode === "acceptEdits";
        if (!zE0(Z, {
                allowFileWrites: J
            })) return {
            behavior: "ask",
            message: "sed command requires approval (contains potentially dangerous operations)",
            decisionReason: {
                type: "other",
                reason: "sed command contains operations that require explicit approval (e.g., write commands, execute commands)"
            }
        }
    }
    return {
        behavior: "passthrough",
        message: "No dangerous sed operations detected"
    }
}
