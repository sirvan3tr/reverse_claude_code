function pU() {
    let A = F0(process.env.CLAUDE_CODE_USE_BEDROCK) || F0(process.env.CLAUDE_CODE_USE_VERTEX) || F0(process.env.CLAUDE_CODE_USE_FOUNDRY),
        B = (zQ() || {}).apiKeyHelper,
        G = process.env.ANTHROPIC_AUTH_TOKEN || B || process.env.CLAUDE_CODE_API_KEY_FILE_DESCRIPTOR,
        {
            source: Z
        } = nE({
            skipRetrievingKeyFromApiKeyHelper: !0
        });
    return !(A || G || (Z === "ANTHROPIC_API_KEY" || Z === "apiKeyHelper") && !F0(process.env.CLAUDE_CODE_REMOTE))
}

