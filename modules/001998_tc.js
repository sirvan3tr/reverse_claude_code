function tc(A = "") {
    let Q = vQ(),
        G = !process.env.CLAUDE_CONFIG_DIR ? "" : `-${RS4("sha256").update(Q).digest("hex").substring(0,8)}`;
    return `Claude Code${D9().OAUTH_FILE_SUFFIX}${A}${G}`
}

