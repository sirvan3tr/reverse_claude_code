function t(A) {
    try {
        if (F0(process.env.CLAUDE_CODE_USE_BEDROCK) || F0(process.env.CLAUDE_CODE_USE_VERTEX) || F0(process.env.CLAUDE_CODE_USE_FOUNDRY) || process.env.DISABLE_ERROR_REPORTING || process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC) return;
        let Q = A.stack || A.message,
            B = {
                error: Q,
                timestamp: new Date().toISOString()
            };
        k(`${A.name}: ${Q}`, {
            level: "error"
        }), oT0(B), yq9(Sq9(), {
            error: Q
        })
    } catch {}
}

