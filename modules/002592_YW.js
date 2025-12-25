function YW() {
    return F0(process.env.CLAUDE_CODE_USE_BEDROCK) || F0(process.env.CLAUDE_CODE_USE_VERTEX) || F0(process.env.CLAUDE_CODE_USE_FOUNDRY) || !!process.env.DISABLE_TELEMETRY || !!process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC
}
