function iu5(A) {
    let {
        fullyUnquotedContent: Q
    } = A;
    if (/[<>|]\s*\$[A-Za-z_]/.test(Q) || /\$[A-Za-z_][A-Za-z0-9_]*\s*[|<>]/.test(Q)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.DANGEROUS_VARIABLES,
        subId: 1
    }), {
        behavior: "ask",
        message: "Command contains variables in dangerous contexts (redirections or pipes)"
    };
    return {
        behavior: "passthrough",
        message: "No dangerous variables"
    }
}

