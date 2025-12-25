class Q31 {
    ws;
    started = !1;
    opened;
    constructor(A) {
        this.ws = A;
        this.opened = new Promise((Q, B) => {
            if (this.ws.readyState === Xv.OPEN) Q();
            else this.ws.on("open", () => {
                Q()
            }), this.ws.on("error", (G) => {
                V3("error", "mcp_websocket_connect_fail"), B(G)
            })
        }), this.ws.on("message", this.onMessageHandler), this.ws.on("error", this.onErrorHandler), this.ws.on("close", this.onCloseHandler)
    }
    onclose;
    onerror;
    onmessage;
    onMessageHandler = (A) => {
        try {
            let Q = JSON.parse(A.toString("utf-8")),
                B = Zk.parse(Q);
            this.onmessage?.(B)
        } catch (Q) {
            this.onErrorHandler(Q)
        }
    };
    onErrorHandler = (A) => {
        V3("error", "mcp_websocket_message_fail"), this.onerror?.(A instanceof Error ? A : Error("Failed to process message"))
    };
    onCloseHandler = () => {
        this.onclose?.(), this.ws.off("message", this.onMessageHandler), this.ws.off("error", this.onErrorHandler), this.ws.off("close", this.onCloseHandler)
    };
    async start() {
        if (this.started) throw Error("Start can only be called once per transport.");
        if (await this.opened, this.ws.readyState !== Xv.OPEN) throw V3("error", "mcp_websocket_start_not_opened"), Error("WebSocket is not open. Cannot start transport.");
        this.started = !0
    }
    async close() {
        if (this.ws.readyState === Xv.OPEN || this.ws.readyState === Xv.CONNECTING) this.ws.close();
        this.onCloseHandler()
    }
    async send(A) {
        if (this.ws.readyState !== Xv.OPEN) throw V3("error", "mcp_websocket_send_not_opened"), Error("WebSocket is not open. Cannot send message.");
        let Q = JSON.stringify(A);
        try {
            await new Promise((B, G) => {
                this.ws.send(Q, (Z) => {
                    if (Z) G(Z);
                    else B()
                })
            })
        } catch (B) {
            throw this.onErrorHandler(B), B
        }
    }
}
