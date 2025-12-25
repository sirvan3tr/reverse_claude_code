var xhA = O(() => {
    PhA = {
        name: "BASH_MAX_OUTPUT_LENGTH",
        default: 30000,
        validate: (A) => {
            if (!A) return {
                effective: 30000,
                status: "valid"
            };
            let G = parseInt(A, 10);
            if (isNaN(G) || G <= 0) return {
                effective: 30000,
                status: "invalid",
                message: `Invalid value "${A}" (using default: 30000)`
            };
            if (G > 150000) return {
                effective: 150000,
                status: "capped",
                message: `Capped from ${G} to 150000`
            };
            return {
                effective: G,
                status: "valid"
            }
        }
    }, ShA = {
        name: "CLAUDE_CODE_MAX_OUTPUT_TOKENS",
        default: 32000,
        validate: (A) => {
            if (!A) return {
                effective: 32000,
                status: "valid"
            };
            let G = parseInt(A, 10);
            if (isNaN(G) || G <= 0) return {
                effective: 32000,
                status: "invalid",
                message: `Invalid value "${A}" (using default: 32000)`
            };
            if (G > 64000) return {
                effective: 64000,
                status: "capped",
                message: `Capped from ${G} to 64000`
            };
            return {
                effective: G,
                status: "valid"
            }
        }
    }
});

