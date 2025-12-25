function mu5(A) {
    let {
        originalCommand: Q
    } = A;
    if (!eF0.test(Q)) return {
        behavior: "passthrough",
        message: "No heredoc in substitution"
    };
    if (uu5(Q)) return {
        behavior: "allow",
        updatedInput: {
            command: Q
        },
        decisionReason: {
            type: "other",
            reason: "Safe command substitution: cat with quoted/escaped heredoc delimiter"
        }
    };
    return {
        behavior: "passthrough",
        message: "Command substitution needs validation"
    }
}

