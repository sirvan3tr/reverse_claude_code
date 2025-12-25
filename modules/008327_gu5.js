function gu5(A) {
    let {
        originalCommand: Q
    } = A, B = Q.trim();
    if (/^\s*\t/.test(Q)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.INCOMPLETE_COMMANDS,
        subId: 1
    }), {
        behavior: "ask",
        message: "Command appears to be an incomplete fragment (starts with tab)"
    };
    if (B.startsWith("-")) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.INCOMPLETE_COMMANDS,
        subId: 2
    }), {
        behavior: "ask",
        message: "Command appears to be an incomplete fragment (starts with flags)"
    };
    if (/^\s*(&&|\|\||;|>>?|<)/.test(Q)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.INCOMPLETE_COMMANDS,
        subId: 3
    }), {
        behavior: "ask",
        message: "Command appears to be a continuation line (starts with operator)"
    };
    return {
        behavior: "passthrough",
        message: "Command appears complete"
    }
}

