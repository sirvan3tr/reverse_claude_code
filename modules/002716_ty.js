function ty() {
    return !!(F0(process.env.CLAUDE_CODE_USE_BEDROCK) || F0(process.env.CLAUDE_CODE_USE_VERTEX) || F0(process.env.CLAUDE_CODE_USE_FOUNDRY))
}

