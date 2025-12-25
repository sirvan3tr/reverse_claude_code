async function mainInit() {
    // Initialize main function tracing
    x9("main_function_start");

    // Set environment variable to prevent default current directory in executable path
    process.env.NoDefaultCurrentDirectoryInExePath = "1";

    // Initialize core functionality
    _V9();

    // Set up process exit handler for cleanup
    process.on("exit", () => {
        GV7();
    });

    // Set up SIGINT handler to gracefully exit
    process.on("SIGINT", () => {
        process.exit(0);
    });

    x9("main_warning_handler_initialized");

    // Parse command line arguments
    let commandLineArgs = process.argv.slice(2);
    let isPrintMode = commandLineArgs.includes("-p") || commandLineArgs.includes("--print");
    let hasSdkUrl = commandLineArgs.some((arg) => arg.startsWith("--sdk-url"));
    let isNonInteractiveMode = isPrintMode || hasSdkUrl || !process.stdout.isTTY;
    console.error("[DEBUG] mainInit: isPrintMode:", isPrintMode, "hasSdkUrl:", hasSdkUrl, "isTTY:", process.stdout.isTTY, "isNonInteractiveMode:", isNonInteractiveMode);

    // Configure based on interactive/non-interactive mode
    console.error("[DEBUG] Before uT0: r0.isInteractive =", typeof r0 !== 'undefined' ? r0.isInteractive : 'r0 undefined');
    uT0(!isNonInteractiveMode);
    console.error("[DEBUG] After uT0: r0.isInteractive =", typeof r0 !== 'undefined' ? r0.isInteractive : 'r0 undefined');
    sK7(isNonInteractiveMode);

    // Determine client type based on environment variables
    let clientType = (() => {
        if (process.env.GITHUB_ACTIONS === "true") {
            return "github-action";
        }
        if (process.env.CLAUDE_CODE_ENTRYPOINT === "sdk-ts") {
            return "sdk-typescript";
        }
        if (process.env.CLAUDE_CODE_ENTRYPOINT === "sdk-py") {
            return "sdk-python";
        }
        if (process.env.CLAUDE_CODE_ENTRYPOINT === "sdk-cli") {
            return "sdk-cli";
        }
        if (process.env.CLAUDE_CODE_ENTRYPOINT === "claude-vscode") {
            return "claude-vscode";
        }
        if (process.env.CLAUDE_CODE_SESSION_ACCESS_TOKEN || process.env.CLAUDE_CODE_WEBSOCKET_AUTH_FILE_DESCRIPTOR) {
            return "remote";
        }
        return "cli";
    })();

    // Initialize client type and run commander
    mT0(clientType);
    x9("main_client_type_determined");
    rK7();
    x9("main_before_run");
    process.title = "claude";
    console.error("[DEBUG] About to call runCommander");
    await runCommander();
    console.error("[DEBUG] runCommander completed");
    x9("main_after_run");
}
