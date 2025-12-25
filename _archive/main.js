async function ZV7() {
    let A = process.argv.slice(2);
    if (A.length === 1 && (A[0] === "--version" || A[0] === "-v" || A[0] === "-V")) {
        x9("cli_version_fast_path"), console.log(`${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.VERSION} (Claude Code)`);
        return
    }
    if (A[0] === "--mcp-cli" && yY()) {
        let B = A.slice(1);
        process.exit(await HV9(B))
    }
    if (A[0] === "--ripgrep") {
        x9("cli_ripgrep_path");
        let B = A.slice(1),
            {
                ripgrepMain: G
            } = await Promise.resolve().then(() => (LV9(), NV9));
        process.exitCode = G(B);
        return
    }
    if (process.argv[2] === "--claude-in-chrome-mcp") {
        x9("cli_claude_in_chrome_mcp_path"), await FV9();
        return
    } else if (process.argv[2] === "--chrome-native-host") {
        x9("cli_chrome_native_host_path"), await UV9();
        return
    }
    x9("cli_before_main_import");
    let {
        main: Q
    } = await Promise.resolve().then(() => (OF9(), LF9));
    x9("cli_after_main_import"), await Q(), x9("cli_after_main_complete")
}
ZV7();