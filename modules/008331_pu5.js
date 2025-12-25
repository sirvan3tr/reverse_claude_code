function pu5(A) {
    let {
        originalCommand: Q
    } = A;
    if (eF0.test(Q)) return {
        behavior: "passthrough",
        message: "Heredoc in substitution"
    };
    let B = /<<-?\s*'[^']+'/,
        G = /<<-?\s*\\\w+/;
    if (B.test(Q) || G.test(Q)) return {
        behavior: "allow",
        updatedInput: {
            command: Q
        },
        decisionReason: {
            type: "other",
            reason: "Heredoc with quoted/escaped delimiter is safe"
        }
    };
    return {
        behavior: "passthrough",
        message: "No heredoc patterns"
    }
}

