class qV9 {
    buffer = Buffer.alloc(0);
    pendingResolve = null;
    closed = !1;
    constructor() {
        process.stdin.on("data", (A) => {
            this.buffer = Buffer.concat([this.buffer, A]), this.tryProcessMessage()
        }), process.stdin.on("end", () => {
            if (this.closed = !0, this.pendingResolve) this.pendingResolve(null), this.pendingResolve = null
        }), process.stdin.on("error", () => {
            if (this.closed = !0, this.pendingResolve) this.pendingResolve(null), this.pendingResolve = null
        })
    }
    tryProcessMessage() {
        if (!this.pendingResolve) return;
        if (this.buffer.length < 4) return;
        let A = this.buffer.readUInt32LE(0);
        if (A === 0 || A > ZR0) {
            pW(`Invalid message length: ${A}`), this.pendingResolve(null), this.pendingResolve = null;
            return
        }
        if (this.buffer.length < 4 + A) return;
        let Q = this.buffer.subarray(4, 4 + A);
        this.buffer = this.buffer.subarray(4 + A);
        let B = Q.toString("utf-8");
        this.pendingResolve(B), this.pendingResolve = null
    }
    async read() {
        if (this.closed) return null;
        if (this.buffer.length >= 4) {
            let A = this.buffer.readUInt32LE(0);
            if (A > 0 && A <= ZR0 && this.buffer.length >= 4 + A) {
                let Q = this.buffer.subarray(4, 4 + A);
                return this.buffer = this.buffer.subarray(4 + A), Q.toString("utf-8")
            }
        }
        return new Promise((A) => {
            this.pendingResolve = A, this.tryProcessMessage()
        })
    }
}
