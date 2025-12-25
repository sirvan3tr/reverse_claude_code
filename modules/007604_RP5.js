async function RP5() {
    try {
        if (F0(process.env.CLAUDE_CODE_USE_BEDROCK) || F0(process.env.CLAUDE_CODE_USE_VERTEX) || F0(process.env.CLAUDE_CODE_USE_FOUNDRY)) return !0;
        return await SQ.get("https://api.anthropic.com/api/hello", {
            timeout: 5000,
            headers: {
                "Cache-Control": "no-cache"
            }
        }), !0
    } catch (A) {
        if (!(A instanceof DBQ)) return !0;
        return A.code !== "EHOSTUNREACH"
    }
}

