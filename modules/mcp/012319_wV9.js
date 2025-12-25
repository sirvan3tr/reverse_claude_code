class wV9 {
    mcpClients = new Map;
    nextClientId = 1;
    server = null;
    running = !1;
    async start() {
        if (this.running) return;
        let A = NPA();
        if (pW(`Creating socket listener: ${A}`), GR0() !== "win32" && zV9(A)) try {
            if (gI7(A).isSocket()) CV9(A)
        } catch {}
        this.server = fI7((Q) => this.handleMcpClient(Q)), await new Promise((Q, B) => {
            this.server.listen(A, () => {
                if (pW("Socket server listening for connections"), GR0() !== "win32") try {
                    hI7(A, 384), pW("Socket permissions set to 0600")
                } catch (G) {
                    pW("Failed to set socket permissions:", G)
                }
                this.running = !0, Q()
            }), this.server.on("error", (G) => {
                pW("Socket server error:", G), B(G)
            })
        })
    }
    async stop() {
        if (!this.running) return;
        for (let [, Q] of this.mcpClients) Q.socket.destroy();
        if (this.mcpClients.clear(), this.server) await new Promise((Q) => {
            this.server.close(() => Q())
        }), this.server = null;
        let A = NPA();
        if (GR0() !== "win32" && zV9(A)) try {
            CV9(A), pW("Cleaned up socket file")
        } catch {}
        this.running = !1
    }
    async isRunning() {
        return this.running
    }
    async getClientCount() {
        return this.mcpClients.size
    }
    async handleMessage(A) {
        let Q = JSON.parse(A);
        switch (pW(`Handling Chrome message type: ${Q.type}`), Q.type) {
            case "ping":
                pW("Responding to ping"), vFA(JSON.stringify({
                    type: "pong",
                    timestamp: Date.now()
                }));
                break;
            case "get_status":
                vFA(JSON.stringify({
                    type: "status_response",
                    native_host_version: mI7
                }));
                break;
            case "tool_response": {
                if (this.mcpClients.size > 0) {
                    pW(`Forwarding tool response to ${this.mcpClients.size} MCP clients`);
                    let {
                        type: B,
                        ...G
                    } = Q, Z = Buffer.from(JSON.stringify(G), "utf-8"), Y = Buffer.alloc(4);
                    Y.writeUInt32LE(Z.length, 0);
                    let J = Buffer.concat([Y, Z]);
                    for (let [X, I] of this.mcpClients) try {
                        I.socket.write(J)
                    } catch (W) {
                        pW(`Failed to send to MCP client ${X}:`, W)
                    }
                }
                break
            }
            case "notification": {
                if (this.mcpClients.size > 0) {
                    pW(`Forwarding notification to ${this.mcpClients.size} MCP clients`);
                    let {
                        type: B,
                        ...G
                    } = Q, Z = Buffer.from(JSON.stringify(G), "utf-8"), Y = Buffer.alloc(4);
                    Y.writeUInt32LE(Z.length, 0);
                    let J = Buffer.concat([Y, Z]);
                    for (let [X, I] of this.mcpClients) try {
                        I.socket.write(J)
                    } catch (W) {
                        pW(`Failed to send notification to MCP client ${X}:`, W)
                    }
                }
                break
            }
            default:
                pW(`Unknown message type: ${Q.type}`), vFA(JSON.stringify({
                    type: "error",
                    error: `Unknown message type: ${Q.type}`
                }))
        }
    }
    handleMcpClient(A) {
        let Q = this.nextClientId++,
            B = {
                id: Q,
                socket: A,
                buffer: Buffer.alloc(0)
            };
        this.mcpClients.set(Q, B), pW(`MCP client ${Q} connected. Total clients: ${this.mcpClients.size}`), vFA(JSON.stringify({
            type: "mcp_connected"
        })), A.on("data", (G) => {
            B.buffer = Buffer.concat([B.buffer, G]);
            while (B.buffer.length >= 4) {
                let Z = B.buffer.readUInt32LE(0);
                if (Z === 0 || Z > ZR0) {
                    pW(`Invalid message length from MCP client ${Q}: ${Z}`), A.destroy();
                    return
                }
                if (B.buffer.length < 4 + Z) break;
                let Y = B.buffer.slice(4, 4 + Z);
                B.buffer = B.buffer.slice(4 + Z);
                try {
                    let J = JSON.parse(Y.toString("utf-8"));
                    pW(`Forwarding tool request from MCP client ${Q}: ${J.method}`), vFA(JSON.stringify({
                        type: "tool_request",
                        method: J.method,
                        params: J.params
                    }))
                } catch (J) {
                    pW(`Failed to parse tool request from MCP client ${Q}:`, J)
                }
            }
        }), A.on("error", (G) => {
            pW(`MCP client ${Q} error: ${G}`)
        }), A.on("close", () => {
            pW(`MCP client ${Q} disconnected. Remaining clients: ${this.mcpClients.size-1}`), this.mcpClients.delete(Q), vFA(JSON.stringify({
                type: "mcp_disconnected"
            }))
        })
    }
}
