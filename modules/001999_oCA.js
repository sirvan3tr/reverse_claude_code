function oCA() {
    try {
        return process.env.USER || _S4().username
    } catch {
        return "claude-code-user"
    }
}

