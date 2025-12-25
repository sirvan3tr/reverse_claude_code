function kBA() {
    let A = process.env.CLAUDE_CODE_SESSION_ACCESS_TOKEN;
    if (A) return A;
    return Hs3()
}
