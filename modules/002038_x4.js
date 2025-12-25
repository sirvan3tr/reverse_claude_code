function x4() {
    return F0(process.env.CLAUDE_CODE_USE_BEDROCK) ? "bedrock" : F0(process.env.CLAUDE_CODE_USE_VERTEX) ? "vertex" : F0(process.env.CLAUDE_CODE_USE_FOUNDRY) ? "foundry" : "firstParty"
}

