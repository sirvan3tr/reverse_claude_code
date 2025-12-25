class HZ0 {
    serverName;
    sendMcpMessage;
    isClosed = !1;
    onclose;
    onerror;
    onmessage;
    constructor(A, Q) {
        this.serverName = A;
        this.sendMcpMessage = Q
    }
    async start() {}
    async send(A) {
        if (this.isClosed) throw Error("Transport is closed");
        let Q = await this.sendMcpMessage(this.serverName, A);
        if (this.onmessage) this.onmessage(Q)
    }
    async close() {
        if (this.isClosed) return;
        this.isClosed = !0, this.onclose?.()
    }
}

