function cu5(A) {
    let {
        originalCommand: Q,
        baseCommand: B
    } = A;
    if (B !== "jq") return {
        behavior: "passthrough",
        message: "Not jq"
    };
    if (/\bsystem\s*\(/.test(Q)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.JQ_SYSTEM_FUNCTION,
        subId: 1
    }), {
        behavior: "ask",
        message: "jq command contains system() function which executes arbitrary commands"
    };
    let G = Q.substring(3).trim();
    if (/(?:^|\s)(?:-f\b|--from-file|--rawfile|--slurpfile|-L\b|--library-path)/.test(G)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.JQ_FILE_ARGUMENTS,
        subId: 1
    }), {
        behavior: "ask",
        message: "jq command contains dangerous flags that could execute code or read arbitrary files"
    };
    return {
        behavior: "passthrough",
        message: "jq command is safe"
    }
}

