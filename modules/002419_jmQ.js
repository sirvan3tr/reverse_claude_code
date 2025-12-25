var jmQ = U((gAG, _mQ) => {
    var zX8 = LA("node:assert"),
        {
            AsyncResource: CX8
        } = LA("node:async_hooks"),
        {
            InvalidArgumentError: $h1,
            SocketError: $X8
        } = o7(),
        LmQ = N3(),
        {
            addSignal: UX8,
            removeSignal: OmQ
        } = dwA();
    class MmQ extends CX8 {
        constructor(A, Q) {
            if (!A || typeof A !== "object") throw new $h1("invalid opts");
            if (typeof Q !== "function") throw new $h1("invalid callback");
            let {
                signal: B,
                opaque: G,
                responseHeaders: Z
            } = A;
            if (B && typeof B.on !== "function" && typeof B.addEventListener !== "function") throw new $h1("signal must be an EventEmitter or EventTarget");
            super("UNDICI_CONNECT");
            this.opaque = G || null, this.responseHeaders = Z || null, this.callback = Q, this.abort = null, UX8(this, B)
        }
        onConnect(A, Q) {
            if (this.reason) {
                A(this.reason);
                return
            }
            zX8(this.callback), this.abort = A, this.context = Q
        }
        onHeaders() {
            throw new $X8("bad connect", null)
        }
        onUpgrade(A, Q, B) {
            let {
                callback: G,
                opaque: Z,
                context: Y
            } = this;
            OmQ(this), this.callback = null;
            let J = Q;
            if (J != null) J = this.responseHeaders === "raw" ? LmQ.parseRawHeaders(Q) : LmQ.parseHeaders(Q);
            this.runInAsyncScope(G, null, null, {
                statusCode: A,
                headers: J,
                socket: B,
                opaque: Z,
                context: Y
            })
        }
        onError(A) {
            let {
                callback: Q,
                opaque: B
            } = this;
            if (OmQ(this), Q) this.callback = null, queueMicrotask(() => {
                this.runInAsyncScope(Q, null, A, {
                    opaque: B
                })
            })
        }
    }

    function RmQ(A, Q) {
        if (Q === void 0) return new Promise((B, G) => {
            RmQ.call(this, A, (Z, Y) => {
                return Z ? G(Z) : B(Y)
            })
        });
        try {
            let B = new MmQ(A, Q);
            this.dispatch({
                ...A,
                method: "CONNECT"
            }, B)
        } catch (B) {
            if (typeof Q !== "function") throw B;
            let G = A?.opaque;
            queueMicrotask(() => Q(B, {
                opaque: G
            }))
        }
    }
    _mQ.exports = RmQ
});
