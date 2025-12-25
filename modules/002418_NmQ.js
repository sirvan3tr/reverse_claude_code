var NmQ = U((hAG, qmQ) => {
    var {
        InvalidArgumentError: Ch1,
        SocketError: DX8
    } = o7(), {
        AsyncResource: FX8
    } = LA("node:async_hooks"), zmQ = N3(), {
        addSignal: EX8,
        removeSignal: CmQ
    } = dwA(), $mQ = LA("node:assert");
    class UmQ extends FX8 {
        constructor(A, Q) {
            if (!A || typeof A !== "object") throw new Ch1("invalid opts");
            if (typeof Q !== "function") throw new Ch1("invalid callback");
            let {
                signal: B,
                opaque: G,
                responseHeaders: Z
            } = A;
            if (B && typeof B.on !== "function" && typeof B.addEventListener !== "function") throw new Ch1("signal must be an EventEmitter or EventTarget");
            super("UNDICI_UPGRADE");
            this.responseHeaders = Z || null, this.opaque = G || null, this.callback = Q, this.abort = null, this.context = null, EX8(this, B)
        }
        onConnect(A, Q) {
            if (this.reason) {
                A(this.reason);
                return
            }
            $mQ(this.callback), this.abort = A, this.context = null
        }
        onHeaders() {
            throw new DX8("bad upgrade", null)
        }
        onUpgrade(A, Q, B) {
            $mQ(A === 101);
            let {
                callback: G,
                opaque: Z,
                context: Y
            } = this;
            CmQ(this), this.callback = null;
            let J = this.responseHeaders === "raw" ? zmQ.parseRawHeaders(Q) : zmQ.parseHeaders(Q);
            this.runInAsyncScope(G, null, null, {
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
            if (CmQ(this), Q) this.callback = null, queueMicrotask(() => {
                this.runInAsyncScope(Q, null, A, {
                    opaque: B
                })
            })
        }
    }

    function wmQ(A, Q) {
        if (Q === void 0) return new Promise((B, G) => {
            wmQ.call(this, A, (Z, Y) => {
                return Z ? G(Z) : B(Y)
            })
        });
        try {
            let B = new UmQ(A, Q);
            this.dispatch({
                ...A,
                method: A.method || "GET",
                upgrade: A.protocol || "Websocket"
            }, B)
        } catch (B) {
            if (typeof Q !== "function") throw B;
            let G = A?.opaque;
            queueMicrotask(() => Q(B, {
                opaque: G
            }))
        }
    }
    qmQ.exports = wmQ
});
