function SsQ() {
    if (F0(process.env.CLAUDE_CODE_USE_BEDROCK) || F0(process.env.CLAUDE_CODE_USE_VERTEX) || F0(process.env.CLAUDE_CODE_USE_FOUNDRY)) return !1;
    if (zB()) return !1;
    return !0
}

