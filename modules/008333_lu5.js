function lu5(A) {
    let {
        unquotedContent: Q
    } = A, B = "Command contains shell metacharacters (;, |, or &) in arguments";
    if (/(?:^|\s)["'][^"']*[;&][^"']*["'](?:\s|$)/.test(Q)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.SHELL_METACHARACTERS,
        subId: 1
    }), {
        behavior: "ask",
        message: "Command contains shell metacharacters (;, |, or &) in arguments"
    };
    if ([/-name\s+["'][^"']*[;|&][^"']*["']/, /-path\s+["'][^"']*[;|&][^"']*["']/, /-iname\s+["'][^"']*[;|&][^"']*["']/].some((Z) => Z.test(Q))) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.SHELL_METACHARACTERS,
        subId: 2
    }), {
        behavior: "ask",
        message: "Command contains shell metacharacters (;, |, or &) in arguments"
    };
    if (/-regex\s+["'][^"']*[;&][^"']*["']/.test(Q)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.SHELL_METACHARACTERS,
        subId: 3
    }), {
        behavior: "ask",
        message: "Command contains shell metacharacters (;, |, or &) in arguments"
    };
    return {
        behavior: "passthrough",
        message: "No metacharacters"
    }
}

