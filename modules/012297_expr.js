as.command("call").description("Invoke an MCP tool").argument("<tool>", "Tool identifier in format <server>/<tool>").argument("<args>", 'Tool arguments as JSON string or "-" for stdin').option("--json", "Output in JSON format").option("--timeout <ms>", "Timeout in milliseconds (default: MCP_TOOL_TIMEOUT env var or effectively infinite)").option("--debug", "Show debug output").action(async (A, Q, B) => {
    let {
        server: G,
        tool: Z
    } = QR0(A);
    if (Q === "-") {
        let I = [];
        for await (let W of process.stdin) I.push(W);
        Q = Buffer.concat(I).toString("utf-8").trim()
    }
    let Y;
    try {
        Y = JSON.parse(Q)
    } catch (I) {
        console.error(V1.red("Error: Invalid JSON arguments")), console.error(String(I)), process.exit(1)
    }
    let J = `mcp__${B7(G)}__${B7(Z)}`,
        X = Date.now();
    try {
        let I = parseInt(B.timeout || "", 10) || w2A(),
            W = {
                server: G,
                tool: Z,
                args: Y,
                timeoutMs: I
            },
            K = mz() ? await z6A(A$, {
                command: "call",
                params: W
            }, I) : await vI7(Z, G, Y, B),
            V = B.json ? JSON.stringify(K) : typeof K === "string" ? K : JSON.stringify(K, null, 2);
        if (await new Promise((H) => {
                process.stdout.write(V + `
`, () => H())
            }), !mz()) await tp("tengu_mcp_cli_command_executed", {
            command: "call",
            tool_name: J,
            success: !0,
            duration_ms: Date.now() - X
        });
        process.exit(0)
    } catch (I) {
        console.error(V1.red("Error calling tool:"), String(I));
        let W = Date.now() - X,
            K = String(I).slice(0, 2000);
        if (!mz()) await tp("tengu_tool_use_error", {
            toolName: J,
            isMcp: !0,
            error: K,
            durationMs: W
        }), await tp("tengu_mcp_cli_command_executed", {
            command: "call",
            tool_name: J,
            success: !1,
            error_type: I instanceof MfA ? "connection_failed" : "tool_execution_failed",
            duration_ms: Date.now() - X
        });
        process.exit(1)
    }
});
