function du5(A) {
    let {
        originalCommand: Q,
        baseCommand: B
    } = A;
    if (B !== "git" || !/^git\s+commit\s+/.test(Q)) return {
        behavior: "passthrough",
        message: "Not a git commit"
    };
    let G = Q.match(/^git\s+commit\s+.*-m\s+(["'])([\s\S]*?)\1(.*)$/);
    if (G) {
        let [, Z, Y, J] = G;
        if (Z === '"' && Y && /\$\(|`|\$\{/.test(Y)) return n("tengu_bash_security_check_triggered", {
            checkId: HJ.GIT_COMMIT_SUBSTITUTION,
            subId: 1
        }), {
            behavior: "ask",
            message: "Git commit message contains command substitution patterns"
        };
        if (J && /\$\(|`|\$\{/.test(J)) return {
            behavior: "passthrough",
            message: "Check patterns in flags"
        };
        if (Y && Y.startsWith("-")) return n("tengu_bash_security_check_triggered", {
            checkId: HJ.OBFUSCATED_FLAGS,
            subId: 5
        }), {
            behavior: "ask",
            message: "Command contains quoted characters in flag names"
        };
        return {
            behavior: "allow",
            updatedInput: {
                command: Q
            },
            decisionReason: {
                type: "other",
                reason: "Git commit with simple quoted message is allowed"
            }
        }
    }
    return {
        behavior: "passthrough",
        message: "Git commit needs validation"
    }
}

