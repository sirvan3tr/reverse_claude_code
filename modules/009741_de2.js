class de2 {
    socket = null;
    connected = !1;
    connecting = !1;
    responseCallback = null;
    notificationHandler = null;
    responseBuffer = Buffer.alloc(0);
    reconnectAttempts = 0;
    maxReconnectAttempts = 10;
    reconnectDelay = 1000;
    reconnectTimer = null;
    context;
    constructor(A) {
        this.context = A
    }
    async connect() {
        let {
            serverName: A,
            logger: Q
        } = this.context;
        if (this.connecting) {
            Q.info(`[${A}] Already connecting, skipping duplicate attempt`);
            return
        }
        this.closeSocket(), this.connecting = !0;
        let B = this.context.socketPath;
        Q.info(`[${A}] Attempting to connect to: ${B}`);
        try {
            await this.validateSocketSecurity(B)
        } catch (G) {
            this.connecting = !1, Q.info(`[${A}] Security validation failed:`, G);
            return
        }
        this.socket = y07(B), this.socket.on("connect", () => {
            this.connected = !0, this.connecting = !1, this.reconnectAttempts = 0, Q.info(`[${A}] Successfully connected to bridge server`)
        }), this.socket.on("data", (G) => {
            this.responseBuffer = Buffer.concat([this.responseBuffer, G]);
            while (this.responseBuffer.length >= 4) {
                let Z = this.responseBuffer.readUInt32LE(0);
                if (this.responseBuffer.length < 4 + Z) break;
                let Y = this.responseBuffer.slice(4, 4 + Z);
                this.responseBuffer = this.responseBuffer.slice(4 + Z);
                try {
                    let J = JSON.parse(Y.toString("utf-8"));
                    if (k07(J)) {
                        if (Q.info(`[${A}] Received notification: ${J.method}`), this.notificationHandler) this.notificationHandler(J)
                    } else if (v07(J)) Q.info(`[${A}] Received tool response: ${J}`), this.handleResponse(J);
                    else Q.info(`[${A}] Received unknown message: ${J}`)
                } catch (J) {
                    Q.info(`[${A}] Failed to parse message:`, J)
                }
            }
        }), this.socket.on("error", (G) => {
            if (Q.info(`[${A}] Socket error:`, G), this.connected = !1, this.connecting = !1, G.code && ["ECONNREFUSED", "ECONNRESET", "EPIPE"].includes(G.code)) this.scheduleReconnect()
        }), this.socket.on("close", () => {
            this.connected = !1, this.connecting = !1, this.scheduleReconnect()
        })
    }
    scheduleReconnect() {
        let {
            serverName: A,
            logger: Q
        } = this.context;
        if (this.reconnectTimer) {
            Q.info(`[${A}] Reconnect already scheduled, skipping`);
            return
        }
        if (this.reconnectAttempts >= this.maxReconnectAttempts) {
            Q.info(`[${A}] Max reconnection attempts reached`), this.cleanup();
            return
        }
        this.reconnectAttempts++;
        let B = Math.min(this.reconnectDelay * Math.pow(1.5, this.reconnectAttempts - 1), 30000);
        Q.info(`[${A}] Reconnecting in ${Math.round(B)}ms (attempt ${this.reconnectAttempts})`), this.reconnectTimer = setTimeout(() => {
            this.reconnectTimer = null, this.connect()
        }, B)
    }
    handleResponse(A) {
        if (this.responseCallback) {
            let Q = this.responseCallback;
            this.responseCallback = null, Q(A)
        }
    }
    setNotificationHandler(A) {
        this.notificationHandler = A
    }
    async ensureConnected() {
        let {
            serverName: A
        } = this.context;
        if (this.connected && this.socket) return !0;
        if (!this.socket && !this.connecting) await this.connect();
        return new Promise((Q, B) => {
            let G = setTimeout(() => {
                    B(new y4A(`[${A}] Connection attempt timed out after 5000ms`))
                }, 5000),
                Z = () => {
                    if (this.connected) clearTimeout(G), Q(!0);
                    else setTimeout(Z, 100)
                };
            Z()
        })
    }
    async sendRequest(A, Q = 30000) {
        let {
            serverName: B
        } = this.context;
        if (!this.socket) throw new y4A(`[${B}] Cannot send request: not connected`);
        let G = this.socket;
        return new Promise((Z, Y) => {
            let J = setTimeout(() => {
                this.responseCallback = null, Y(new y4A(`[${B}] Tool request timed out after ${Q}ms`))
            }, Q);
            this.responseCallback = (V) => {
                clearTimeout(J), Z(V)
            };
            let X = JSON.stringify(A),
                I = Buffer.from(X, "utf-8"),
                W = Buffer.allocUnsafe(4);
            W.writeUInt32LE(I.length, 0);
            let K = Buffer.concat([W, I]);
            G.write(K)
        })
    }
    async callTool(A, Q) {
        let B = {
            method: "execute_tool",
            params: {
                client_id: this.context.clientTypeId,
                tool: A,
                args: Q
            }
        };
        return this.sendRequestWithRetry(B)
    }
    async sendRequestWithRetry(A) {
        let {
            serverName: Q,
            logger: B
        } = this.context;
        try {
            return await this.sendRequest(A)
        } catch (G) {
            if (!(G instanceof y4A)) throw G;
            return B.info(`[${Q}] Connection error, forcing reconnect and retrying: ${G.message}`), this.closeSocket(), await this.ensureConnected(), await this.sendRequest(A)
        }
    }
    isConnected() {
        return this.connected
    }
    closeSocket() {
        if (this.socket) this.socket.removeAllListeners(), this.socket.end(), this.socket.destroy(), this.socket = null;
        this.connected = !1, this.connecting = !1
    }
    cleanup() {
        if (this.reconnectTimer) clearTimeout(this.reconnectTimer), this.reconnectTimer = null;
        this.closeSocket(), this.reconnectAttempts = 0, this.responseBuffer = Buffer.alloc(0), this.responseCallback = null
    }
    disconnect() {
        this.cleanup()
    }
    async validateSocketSecurity(A) {
        let {
            serverName: Q,
            logger: B
        } = this.context;
        if (x07() === "win32") return;
        try {
            let G = await S07.stat(A);
            if (!G.isSocket()) throw Error(`[${Q}] Path exists but it's not a socket: ${A}`);
            let Z = G.mode & 511;
            if (Z !== 384) throw Error(`[${Q}] Insecure socket permissions: ${Z.toString(8)} (expected 0600). Socket may have been tampered with. `);
            let Y = process.getuid?.();
            if (Y !== void 0 && G.uid !== Y) throw Error(`Socket not owned by current user (uid: ${Y}, socket uid: ${G.uid}). Potential security risk.`);
            B.info(`[${Q}] Socket security validation passed`)
        } catch (G) {
            if (G.code === "ENOENT") {
                B.info(`[${Q}] Socket not found, will be created by server`);
                return
            }
            throw G
        }
    }
}

