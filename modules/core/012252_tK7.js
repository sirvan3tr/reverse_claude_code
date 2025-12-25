async function tK7() {
    x9("main_function_start"), process.env.NoDefaultCurrentDirectoryInExePath = "1", _V9(), process.on("exit", () => {
        GV7()
    }), process.on("SIGINT", () => {
        process.exit(0)
    }), x9("main_warning_handler_initialized");
    let A = process.argv.slice(2),
        Q = A.includes("-p") || A.includes("--print"),
        B = A.some((J) => J.startsWith("--sdk-url")),
        G = Q || B || !process.stdout.isTTY;
    uT0(!G), sK7(G);
    let Y = (() => {
        if (process.env.GITHUB_ACTIONS === "true") return "github-action";
        if (process.env.CLAUDE_CODE_ENTRYPOINT === "sdk-ts") return "sdk-typescript";
        if (process.env.CLAUDE_CODE_ENTRYPOINT === "sdk-py") return "sdk-python";
        if (process.env.CLAUDE_CODE_ENTRYPOINT === "sdk-cli") return "sdk-cli";
        if (process.env.CLAUDE_CODE_ENTRYPOINT === "claude-vscode") return "claude-vscode";
        if (process.env.CLAUDE_CODE_SESSION_ACCESS_TOKEN || process.env.CLAUDE_CODE_WEBSOCKET_AUTH_FILE_DESCRIPTOR) return "remote";
        return "cli"
    })();
    mT0(Y), x9("main_client_type_determined"), rK7(), x9("main_before_run"), process.title = "claude", await QV7(), x9("main_after_run")
}

