class jfA {
    server = null;
    secret;
    port = null;
    mcpClients;
    availableTools;
    resources;
    constructor(A, Q) {
        this.mcpClients = A, this.availableTools = Q || [], this.resources = {}, this.secret = pI7(32).toString("hex")
    }
    async start() {
        if (this.server) throw Error("MCP CLI endpoint already started");
        return new Promise((A, Q) => {
            this.server = dI7((B, G) => {
                this.handleRequest(B, G)
            }), this.server.on("error", (B) => {
                t(B), Q(B)
            }), this.server.listen(0, "127.0.0.1", () => {
                let B = this.server.address();
                if (!B || typeof B === "string") {
                    Q(Error("Failed to get server address"));
                    return
                }
                this.port = B.port;
                let G = `http://127.0.0.1:${this.port}`;
                k(`[MCP CLI Endpoint] Started on ${G}`), A({
                    port: this.port,
                    url: G
                })
            })
        })
    }
    getSecret() {
        return this.secret
    }
    async handleRequest(A, Q) {
        if (A.setTimeout(30000), A.on("timeout", () => {
                k("[MCP CLI Endpoint] Request timeout"), Q.writeHead(408, {
                    "Content-Type": "application/json"
                }), Q.end(JSON.stringify({
                    error: "Request Timeout"
                }))
            }), A.method !== "POST" || A.url !== "/mcp") {
            Q.writeHead(404, {
                "Content-Type": "application/json"
            }), Q.end(JSON.stringify({
                error: "Not Found"
            }));
            return
        }
        let B = A.headers.authorization;
        if (!B?.startsWith("Bearer ")) {
            Q.writeHead(403, {
                "Content-Type": "application/json"
            }), Q.end(JSON.stringify({
                error: "Forbidden"
            }));
            return
        }
        let G = B.slice(7);
        if (!this.validateSecret(G)) {
            Q.writeHead(403, {
                "Content-Type": "application/json"
            }), Q.end(JSON.stringify({
                error: "Forbidden"
            }));
            return
        }
        let Z = 10485760,
            Y = 0,
            J = "";
        A.on("data", (X) => {
            if (Y += X.length, Y > Z) {
                k(`[MCP CLI Endpoint] Request too large: ${Y} bytes`), Q.writeHead(413, {
                    "Content-Type": "application/json"
                }), Q.end(JSON.stringify({
                    error: "Payload Too Large"
                })), A.destroy();
                return
            }
            J += X.toString()
        }), A.on("end", async () => {
            try {
                let X = JSON.parse(J),
                    I = XV9.parse(X),
                    W = await this.handleCommand(I);
                Q.writeHead(200, {
                    "Content-Type": "application/json"
                }), Q.end(JSON.stringify(W))
            } catch (X) {
                let I = 500;
                if (X instanceof SyntaxError) I = 400;
                else if (X && typeof X === "object" && "name" in X) {
                    if (X.name === "ZodError") I = 400
                }
                Q.writeHead(I, {
                    "Content-Type": "application/json"
                }), Q.end(JSON.stringify({
                    error: X instanceof Error ? X.message : "Unknown error",
                    type: X instanceof Error ? X.constructor.name : "Error"
                })), t(X instanceof Error ? X : Error(String(X)))
            }
        }), A.on("error", (X) => {
            if (t(X), !Q.headersSent) Q.writeHead(500, {
                "Content-Type": "application/json"
            }), Q.end(JSON.stringify({
                error: "Internal Server Error"
            }))
        })
    }
    validateSecret(A) {
        try {
            let Q = Buffer.from(A),
                B = Buffer.from(this.secret);
            if (Q.length !== B.length) return !1;
            return cI7(Q, B)
        } catch {
            return !1
        }
    }
    async handleCommand(A) {
        let Q = Date.now(),
            B = A.command === "call" ? `mcp__${A.params.server}__${A.params.tool}` : void 0;
        try {
            let {
                data: G,
                metadata: Z
            } = await this.executeCommand(A), Y = Date.now() - Q;
            if (A.command === "call") n("tengu_tool_use_success", {
                toolName: B,
                isMcp: !0,
                durationMs: Y
            });
            return n("tengu_mcp_cli_command_executed", {
                command: A.command,
                success: !0,
                duration_ms: Y,
                ...Z
            }), G
        } catch (G) {
            let Z = G instanceof Error ? G : Error(String(G)),
                Y = Date.now() - Q,
                J = String(G).slice(0, 2000);
            if (A.command === "call") n("tengu_tool_use_error", {
                toolName: B,
                isMcp: !0,
                error: J,
                durationMs: Y
            });
            throw n("tengu_mcp_cli_command_executed", {
                command: A.command,
                success: !1,
                error_type: A.command === "call" ? "tool_execution_failed" : Z.constructor,
                duration_ms: Date.now() - Q
            }), G
        }
    }
    async executeCommand(A) {
        switch (A.command) {
            case "servers": {
                let Q = SD1(this.mcpClients);
                return {
                    data: Q,
                    metadata: {
                        server_count: Q.length
                    }
                }
            }
            case "tools": {
                let Q = xD1(this.availableTools, A.params);
                return {
                    data: Q,
                    metadata: {
                        tool_count: Q.length,
                        filtered: !!A.params?.server
                    }
                }
            }
            case "info": {
                let Q = await yD1(this.availableTools, A.params);
                if (!Q) {
                    let B = OfA(this.mcpClients, A.params.server, this.getNormalizedNames()),
                        G = E6A(A.params.server, B?.type);
                    if (G) throw G;
                    throw new YR0(`Tool '${A.params.toolName}' not found on server '${A.params.server}'`)
                }
                return {
                    data: Q,
                    metadata: {
                        tool_found: !0
                    }
                }
            }
            case "grep": {
                let Q = vD1(this.availableTools, A.params);
                return {
                    data: Q,
                    metadata: {
                        match_count: Q.length
                    }
                }
            }
            case "resources": {
                let Q = kD1(this.resources, A.params, this.getNormalizedNames());
                return {
                    data: Q,
                    metadata: {
                        resource_count: Q.length,
                        filtered: !!A.params?.server
                    }
                }
            }
            case "call": {
                let {
                    server: Q,
                    tool: B
                } = A.params;
                return {
                    data: await this.callTool(A.params),
                    metadata: {
                        tool_name: `mcp__${Q}__${B}`
                    }
                }
            }
            case "read":
                return {
                    data: await this.readResource(A.params), metadata: {
                        server: A.params.server
                    }
                };
            default: {
                let Q = A;
                throw Error("Unknown command")
            }
        }
    }
    getConnectedClient(A) {
        let Q = OfA(this.mcpClients, A, this.getNormalizedNames()),
            B = E6A(A, Q?.type);
        if (B) throw B;
        return Q
    }
    async callTool({
        server: A,
        tool: Q,
        args: B,
        timeoutMs: G
    }) {
        let Z = this.getConnectedClient(A),
            Y = `mcp__${A}__${Q}`,
            J = this.availableTools.find((W) => W.name === Y);
        if (this.availableTools.length > 0 && !J) throw new YR0(`Tool '${Q}' not found on server '${A}'`);
        let X = J?.originalMcpToolName || Q;
        return await Z.client.request({
            method: "tools/call",
            params: {
                name: X,
                arguments: B
            }
        }, A$, G ? {
            signal: AbortSignal.timeout(G)
        } : void 0)
    }
    async readResource({
        server: A,
        uri: Q,
        timeoutMs: B
    }) {
        return await this.getConnectedClient(A).client.readResource({
            uri: Q
        }, B ? {
            signal: AbortSignal.timeout(B)
        } : void 0)
    }
    async stop() {
        if (!this.server) return;
        return new Promise((A, Q) => {
            this.server.close((B) => {
                if (B) Q(B);
                else k("[MCP CLI Endpoint] Stopped"), this.server = null, this.port = null, A()
            })
        })
    }
    updateClients(A) {
        this.mcpClients = A
    }
    updateTools(A) {
        this.availableTools = A
    }
    updateResources(A) {
        this.resources = A
    }
    getNormalizedNames() {
        let A = {};
        for (let Q of this.mcpClients) A[B7(Q.name)] = Q.name;
        return A
    }
}
