as.command("info").description("Get detailed information about a tool").argument("<tool>", "Tool identifier in format <server>/<tool>").option("--json", "Output in JSON format").action(async (A, Q) => {
    let B = await RfA("info", async () => {
        let {
            server: Z,
            tool: Y
        } = QR0(A), J = {
            server: Z,
            toolName: Y
        };
        if (mz()) return await z6A(ZV9, {
            command: "info",
            params: J
        });
        let X = ns(),
            I = await yD1(X.tools, J);
        if (!I) {
            let W = OfA(X.clients, Z, X.normalizedNames),
                K = E6A(Z, W?.type);
            if (K) throw K;
            throw Error(`Tool '${Y}' not found on server '${Z}'`)
        }
        return I
    }, () => ({
        tool_found: !0
    }), {
        tool_found: !1
    });
    if (!B.success) process.exit(1);
    let G = B.data;
    if (Q.json) console.log(JSON.stringify(G));
    else {
        if (console.log(V1.bold(`Tool: ${A}`)), console.log(V1.dim(`Server: ${G.server}`)), G.description) console.log(V1.dim(`Description: ${G.description}`));
        console.log(), console.log(V1.bold("Input Schema:")), console.log(JSON.stringify(G.inputSchema, null, 2))
    }
});
