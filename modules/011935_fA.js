class _fA {
    constructor(A = DV9.stdin, Q = DV9.stdout) {
        this._stdin = A, this._stdout = Q, this._readBuffer = new DTA, this._started = !1, this._ondata = (B) => {
            this._readBuffer.append(B), this.processReadBuffer()
        }, this._onerror = (B) => {
            var G;
            (G = this.onerror) === null || G === void 0 || G.call(this, B)
        }
    }
    async start() {
        if (this._started) throw Error("StdioServerTransport already started! If using Server class, note that connect() calls start() automatically.");
        this._started = !0, this._stdin.on("data", this._ondata), this._stdin.on("error", this._onerror)
    }
    processReadBuffer() {
        var A, Q;
        while (!0) try {
            let B = this._readBuffer.readMessage();
            if (B === null) break;
            (A = this.onmessage) === null || A === void 0 || A.call(this, B)
        } catch (B) {
            (Q = this.onerror) === null || Q === void 0 || Q.call(this, B)
        }
    }
    async close() {
        var A;
        if (this._stdin.off("data", this._ondata), this._stdin.off("error", this._onerror), this._stdin.listenerCount("data") === 0) this._stdin.pause();
        this._readBuffer.clear(), (A = this.onclose) === null || A === void 0 || A.call(this)
    }
    send(A) {
        return new Promise((Q) => {
            let B = W81(A);
            if (this._stdout.write(B)) Q();
            else this._stdout.once("drain", Q)
        })
    }
}
