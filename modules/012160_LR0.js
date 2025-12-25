class LR0 {
    ws = null;
    lastSentId = null;
    url;
    state = "idle";
    onData;
    onCloseCallback;
    headers;
    sessionId;
    reconnectAttempts = 0;
    reconnectTimer = null;
    pingInterval = null;
    messageBuffer;
    constructor(A, Q = {}, B) {
        this.url = A, this.headers = Q, this.sessionId = B, this.messageBuffer = new VNA(WK7)
    }
    connect() {
        if (this.state !== "idle" && this.state !== "reconnecting") {
            k(`WebSocketTransport: Cannot connect, current state is ${this.state}`, {
                level: "error"
            }), V3("error", "cli_websocket_connect_failed");
            return
        }
        this.state = "reconnecting", k(`WebSocketTransport: Opening ${this.url.href}`), V3("info", "cli_websocket_connect_opening");
        let A = {
            ...this.headers
        };
        if (this.lastSentId) A["X-Last-Request-Id"] = this.lastSentId, k(`WebSocketTransport: Adding X-Last-Request-Id header: ${this.lastSentId}`);
        this.ws = new Xv(this.url.href, {
            headers: A,
            agent: HqA(this.url.href)
        }), this.ws.on("open", () => {
            k("WebSocketTransport: Connected"), V3("info", "cli_websocket_connect_connected");
            let Q = this.ws.upgradeReq;
            if (Q?.headers?.["x-last-request-id"]) {
                let B = Q.headers["x-last-request-id"];
                this.replayBufferedMessages(B)
            }
            this.reconnectAttempts = 0, this.state = "connected", this.startPingInterval(), uA2(() => {
                if (this.state === "connected" && this.ws) try {
                    this.ws.send(JSON.stringify({
                        type: "keep_alive"
                    }) + `
`), k("WebSocketTransport: Sent keep_alive (activity signal)")
                } catch (B) {
                    k(`WebSocketTransport: Keep-alive failed: ${B}`, {
                        level: "error"
                    }), V3("error", "cli_websocket_keepalive_failed")
                }
            })
        }), this.ws.on("message", (Q) => {
            let B = Q.toString();
            if (this.onData) this.onData(B)
        }), this.ws.on("error", (Q) => {
            k(`WebSocketTransport: Error: ${Q.message}`, {
                level: "error"
            }), V3("error", "cli_websocket_connect_error"), this.handleConnectionError()
        }), this.ws.on("close", (Q, B) => {
            k(`WebSocketTransport: Closed: ${Q}`, {
                level: "error"
            }), V3("error", "cli_websocket_connect_closed"), this.handleConnectionError()
        })
    }
    sendLine(A) {
        if (!this.ws || this.state !== "connected") return k("WebSocketTransport: Not connected"), V3("info", "cli_websocket_send_not_connected"), !1;
        try {
            return this.ws.send(A), !0
        } catch (Q) {
            return k(`WebSocketTransport: Failed to send: ${Q}`, {
                level: "error"
            }), V3("error", "cli_websocket_send_error"), this.ws = null, this.handleConnectionError(), !1
        }
    }
    doDisconnect() {
        if (this.stopPingInterval(), G50(), this.ws) this.ws.close(), this.ws = null
    }
    handleConnectionError() {
        if (k(`WebSocketTransport: Disconnected from ${this.url.href}`), V3("info", "cli_websocket_disconnected"), this.doDisconnect(), this.state === "closing" || this.state === "closed") return;
        if (this.reconnectAttempts < yD9) {
            if (this.reconnectTimer) clearTimeout(this.reconnectTimer), this.reconnectTimer = null;
            this.state = "reconnecting", this.reconnectAttempts++;
            let A = Math.min(KK7 * Math.pow(2, this.reconnectAttempts - 1), VK7);
            k(`WebSocketTransport: Reconnecting in ${A}ms (attempt ${this.reconnectAttempts}/${yD9})`), V3("error", "cli_websocket_reconnect_attempt", {
                reconnectAttempts: this.reconnectAttempts
            }), this.reconnectTimer = setTimeout(() => {
                this.reconnectTimer = null, this.connect()
            }, A)
        } else if (k(`WebSocketTransport: Max reconnection attempts reached for ${this.url.href}`, {
                level: "error"
            }), V3("error", "cli_websocket_reconnect_exhausted", {
                reconnectAttempts: this.reconnectAttempts
            }), this.state = "closed", this.onCloseCallback) this.onCloseCallback()
    }
    close() {
        if (this.reconnectTimer) clearTimeout(this.reconnectTimer), this.reconnectTimer = null;
        this.stopPingInterval(), G50(), this.state = "closing", this.doDisconnect()
    }
    replayBufferedMessages(A) {
        let Q = this.messageBuffer.toArray();
        if (Q.length === 0) return;
        let B = 0;
        if (A) {
            let Z = Q.findIndex((Y) => ("uuid" in Y) && Y.uuid === A);
            if (Z >= 0) B = Z + 1
        }
        let G = Q.slice(B);
        if (G.length === 0) {
            k("WebSocketTransport: No new messages to replay"), V3("info", "cli_websocket_no_messages_to_replay");
            return
        }
        k(`WebSocketTransport: Replaying ${G.length} buffered messages`), V3("info", "cli_websocket_messages_to_replay", {
            count: G.length
        });
        for (let Z of G) {
            let Y = JSON.stringify(Z) + `
`;
            if (!this.sendLine(Y)) {
                this.handleConnectionError();
                break
            }
        }
    }
    isConnectedStatus() {
        return this.state === "connected"
    }
    setOnData(A) {
        this.onData = A
    }
    setOnClose(A) {
        this.onCloseCallback = A
    }
    write(A) {
        if ("uuid" in A && typeof A.uuid === "string") this.messageBuffer.add(A), this.lastSentId = A.uuid;
        let Q = JSON.stringify(A) + `
`;
        if (this.state !== "connected") return;
        let B = this.sessionId ? ` session=${this.sessionId}` : "";
        k(`WebSocketTransport: Sending message type=${A.type}${B}`), this.sendLine(Q)
    }
    startPingInterval() {
        this.stopPingInterval(), this.pingInterval = setInterval(() => {
            if (this.state === "connected" && this.ws) try {
                this.ws.ping()
            } catch (A) {
                k(`WebSocketTransport: Ping failed: ${A}`, {
                    level: "error"
                }), V3("error", "cli_websocket_ping_failed")
            }
        }, HK7)
    }
    stopPingInterval() {
        if (this.pingInterval) clearInterval(this.pingInterval), this.pingInterval = null
    }
}
