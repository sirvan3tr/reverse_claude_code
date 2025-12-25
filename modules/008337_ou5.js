function ou5(A) {
    let {
        originalCommand: Q
    } = A;
    if (/\$IFS|\$\{[^}]*IFS/.test(Q)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.IFS_INJECTION,
        subId: 1
    }), {
        behavior: "ask",
        message: "Command contains IFS variable usage which could bypass security validation"
    };
    return {
        behavior: "passthrough",
        message: "No IFS injection detected"
    }
}

