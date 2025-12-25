function sK7(A) {
    if (process.env.CLAUDE_CODE_ENTRYPOINT) return;
    let Q = process.argv.slice(2),
        B = Q.indexOf("mcp");
    if (B !== -1 && Q[B + 1] === "serve") {
        process.env.CLAUDE_CODE_ENTRYPOINT = "mcp";
        return
    }
    if (F0(process.env.CLAUDE_CODE_ACTION)) {
        process.env.CLAUDE_CODE_ENTRYPOINT = "claude-code-github-action";
        return
    }
    process.env.CLAUDE_CODE_ENTRYPOINT = A ? "sdk-cli" : "cli"
}
