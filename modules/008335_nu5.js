function nu5(A) {
    let {
        unquotedContent: Q,
        fullyUnquotedContent: B
    } = A;
    if (fu5(Q, "`")) return {
        behavior: "ask",
        message: "Command contains backticks (`) for command substitution"
    };
    for (let {
            pattern: G,
            message: Z
        }
        of vu5)
        if (G.test(Q)) return n("tengu_bash_security_check_triggered", {
            checkId: HJ.DANGEROUS_PATTERNS_COMMAND_SUBSTITUTION,
            subId: 1
        }), {
            behavior: "ask",
            message: `Command contains ${Z}`
        };
    if (/</.test(B)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.DANGEROUS_PATTERNS_INPUT_REDIRECTION,
        subId: 1
    }), {
        behavior: "ask",
        message: "Command contains input redirection (<) which could read sensitive files"
    };
    if (/>/.test(B)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.DANGEROUS_PATTERNS_OUTPUT_REDIRECTION,
        subId: 1
    }), {
        behavior: "ask",
        message: "Command contains output redirection (>) which could write to arbitrary files"
    };
    return {
        behavior: "passthrough",
        message: "No dangerous patterns"
    }
}

