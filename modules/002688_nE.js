function nE(A = {}) {
    if (tT0() && process.env.ANTHROPIC_API_KEY) return {
        key: process.env.ANTHROPIC_API_KEY,
        source: "ANTHROPIC_API_KEY"
    };
    if (F0(!1)) {
        let G = vO1();
        if (G) return {
            key: G,
            source: "ANTHROPIC_API_KEY"
        };
        if (!process.env.ANTHROPIC_API_KEY && !process.env.CLAUDE_CODE_OAUTH_TOKEN && !process.env.CLAUDE_CODE_OAUTH_TOKEN_FILE_DESCRIPTOR) throw Error("ANTHROPIC_API_KEY or CLAUDE_CODE_OAUTH_TOKEN env var is required");
        if (process.env.ANTHROPIC_API_KEY) return {
            key: process.env.ANTHROPIC_API_KEY,
            source: "ANTHROPIC_API_KEY"
        };
        return {
            key: null,
            source: "none"
        }
    }
    if (process.env.ANTHROPIC_API_KEY && b1().customApiKeyResponses?.approved?.includes(LN(process.env.ANTHROPIC_API_KEY))) return {
        key: process.env.ANTHROPIC_API_KEY,
        source: "ANTHROPIC_API_KEY"
    };
    let Q = vO1();
    if (Q) return {
        key: Q,
        source: "ANTHROPIC_API_KEY"
    };
    if (A.skipRetrievingKeyFromApiKeyHelper) {
        if (yqA()) return {
            key: null,
            source: "apiKeyHelper"
        }
    } else {
        let G = vqA(q9());
        if (G) return {
            key: G,
            source: "apiKeyHelper"
        }
    }
    let B = kqA();
    if (B) return B;
    return {
        key: null,
        source: "none"
    }
}

