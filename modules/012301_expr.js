as.command("read").description("Read an MCP resource").argument("<resource>", "Resource identifier in format <server>/<resource> or <server> <uri>").argument("[uri]", "Optional: Direct resource URI (file://, https://, etc.)").option("--json", "Output in JSON format").option("--timeout <ms>", "Timeout in milliseconds (default: MCP_TOOL_TIMEOUT env var or effectively infinite)").option("--debug", "Show debug output").action(async (A, Q, B) => {
    let G, Z, Y;
    if (Q) G = A, Y = Q;
    else {
        let I = QR0(A);
        G = I.server, Z = I.tool
    }
    let J;
    if (Y) {
        if (J = Y, B.debug) console.log(`Using direct URI: ${J}`)
    } else {
        let I = ns(),
            K = yI7(I, G).find((V) => V.name === Z || V.uri === Z);
        if (!K) console.error(V1.red(`Error: Resource '${Z}' not found on server '${G}'`)), process.exit(1);
        J = K.uri
    }
    let X = Date.now();
    try {
        let I = parseInt(B.timeout || "", 10) || w2A(),
            W = {
                server: G,
                uri: J,
                timeoutMs: I
            },
            K = mz() ? await z6A(UBA, {
                command: "read",
                params: W
            }, I) : await kI7(G, J, B);
        if (B.json) console.log(JSON.stringify(K));
        else if (K.contents && Array.isArray(K.contents)) K.contents.forEach((V) => {
            if (V && typeof V === "object") {
                if ("text" in V) console.log(V.text);
                else if ("blob" in V) {
                    console.log(V1.yellow("[Binary blob content]"));
                    let H = "mimeType" in V ? V.mimeType : void 0;
                    console.log(V1.dim(`MIME type: ${H||"unknown"}`))
                }
            }
        });
        else console.log(JSON.stringify(K, null, 2));
        if (!mz()) await tp("tengu_mcp_cli_command_executed", {
            command: "read",
            success: !0,
            duration_ms: Date.now() - X
        });
        process.exit(0)
    } catch (I) {
        if (console.error(V1.red("Error reading resource:"), String(I)), !mz()) await tp("tengu_mcp_cli_command_executed", {
            command: "read",
            success: !1,
            error_type: I instanceof MfA ? "connection_failed" : "read_failed",
            duration_ms: Date.now() - X
        });
        process.exit(1)
    }
});
