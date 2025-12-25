var SX1 = O(() => {
    N0();
    eF0 = /\$\(.*<</, vu5 = [{
        pattern: /<\(/,
        message: "process substitution <()"
    }, {
        pattern: />\(/,
        message: "process substitution >()"
    }, {
        pattern: /\$\(/,
        message: "$() command substitution"
    }, {
        pattern: /\$\{/,
        message: "${} parameter substitution"
    }, {
        pattern: /~\[/,
        message: "Zsh-style parameter expansion"
    }, {
        pattern: /\(e:/,
        message: "Zsh-style glob qualifiers"
    }, {
        pattern: /<#/,
        message: "PowerShell comment syntax"
    }], HJ = {
        INCOMPLETE_COMMANDS: 1,
        JQ_SYSTEM_FUNCTION: 2,
        JQ_FILE_ARGUMENTS: 3,
        OBFUSCATED_FLAGS: 4,
        SHELL_METACHARACTERS: 5,
        DANGEROUS_VARIABLES: 6,
        NEWLINES: 7,
        DANGEROUS_PATTERNS_COMMAND_SUBSTITUTION: 8,
        DANGEROUS_PATTERNS_INPUT_REDIRECTION: 9,
        DANGEROUS_PATTERNS_OUTPUT_REDIRECTION: 10,
        IFS_INJECTION: 11,
        GIT_COMMIT_SUBSTITUTION: 12,
        PROC_ENVIRON_ACCESS: 13
    }
});

