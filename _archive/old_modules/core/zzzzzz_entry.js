async function cliEntryPoint() {
    let commandLineArgs = process.argv.slice(2);

    // Fast path for version flag
    if (commandLineArgs.length === 1 && (commandLineArgs[0] === "--version" || commandLineArgs[0] === "-v" || commandLineArgs[0] === "-V")) {
        x9("cli_version_fast_path");
        const versionInfo = {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        };
        console.log(`${versionInfo.VERSION} (Claude Code)`);
        return;
    }

    // MCP CLI mode
    if (commandLineArgs[0] === "--mcp-cli" && yY()) {
        let remainingArgs = commandLineArgs.slice(1);
        process.exit(await HV9(remainingArgs));
    }

    // Ripgrep mode
    if (commandLineArgs[0] === "--ripgrep") {
        x9("cli_ripgrep_path");
        let remainingArgs = commandLineArgs.slice(1);
        let {
            ripgrepMain: ripgrepMainFunction
        } = await Promise.resolve().then(() => (LV9(), NV9));
        process.exitCode = ripgrepMainFunction(remainingArgs);
        return;
    }

    // Claude in Chrome MCP mode
    if (process.argv[2] === "--claude-in-chrome-mcp") {
        x9("cli_claude_in_chrome_mcp_path");
        await FV9();
        return;
    }

    // Chrome native host mode
    if (process.argv[2] === "--chrome-native-host") {
        x9("cli_chrome_native_host_path");
        await UV9();
        return;
    }

    // Default: load and run main function
    x9("cli_before_main_import");
    let {
        main: mainFunction
    } = await Promise.resolve().then(() => (initAndDispatch(), LF9));
    x9("cli_after_main_import");
    console.error("[DEBUG] About to call mainFunction");
    try {
        await mainFunction();
        console.error("[DEBUG] mainFunction completed");
    } catch (error) {
        console.error("[DEBUG] mainFunction error:", error);
        throw error;
    }
    x9("cli_after_main_complete");
}

// Call entry point with proper error handling
cliEntryPoint().catch((error) => {
    console.error("Error:", error);
    process.exit(1);
});
