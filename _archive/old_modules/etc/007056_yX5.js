function yX5(A) {
    if (A.maxRetries) return A.maxRetries;
    if (process.env.CLAUDE_CODE_MAX_RETRIES) return parseInt(process.env.CLAUDE_CODE_MAX_RETRIES, 10);
    return RX5
}
