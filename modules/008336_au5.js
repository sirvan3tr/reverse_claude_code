function au5(A) {
    let {
        fullyUnquotedContent: Q
    } = A;
    if (!/[\n\r]/.test(Q)) return {
        behavior: "passthrough",
        message: "No newlines"
    };
    if (/[\n\r]\s*[a-zA-Z/.~]/.test(Q)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.NEWLINES,
        subId: 1
    }), {
        behavior: "ask",
        message: "Command contains newlines that could separate multiple commands"
    };
    return {
        behavior: "passthrough",
        message: "Newlines appear to be within data"
    }
}

