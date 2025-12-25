var AmQ = U((vAG, Eh1) => {
    var iJ8 = LA("node:assert"),
        {
            Readable: nJ8
        } = Hh1(),
        {
            InvalidArgumentError: lGA,
            RequestAbortedError: tuQ
        } = o7(),
        HN = N3(),
        {
            getResolveErrorBodyCallback: aJ8
        } = Dh1(),
        {
            AsyncResource: oJ8
        } = LA("node:async_hooks");
    class Fh1 extends oJ8 {
        constructor(A, Q) {
            if (!A || typeof A !== "object") throw new lGA("invalid opts");
            let {
                signal: B,
                method: G,
                opaque: Z,
                body: Y,
                onInfo: J,
                responseHeaders: X,
                throwOnError: I,
                highWaterMark: W
            } = A;
            try {
                if (typeof Q !== "function") throw new lGA("invalid callback");
                if (W && (typeof W !== "number" || W < 0)) throw new lGA("invalid highWaterMark");
                if (B && typeof B.on !== "function" && typeof B.addEventListener !== "function") throw new lGA("signal must be an EventEmitter or EventTarget");
                if (G === "CONNECT") throw new lGA("invalid method");
                if (J && typeof J !== "function") throw new lGA("invalid onInfo callback");
                super("UNDICI_REQUEST")
            } catch (K) {
                if (HN.isStream(Y)) HN.destroy(Y.on("error", HN.nop), K);
                throw K
            }
            if (this.method = G, this.responseHeaders = X || null, this.opaque = Z || null, this.callback = Q, this.res = null, this.abort = null, this.body = Y, this.trailers = {}, this.context = null, this.onInfo = J || null, this.throwOnError = I, this.highWaterMark = W, this.signal = B, this.reason = null, this.removeAbortListener = null, HN.isStream(Y)) Y.on("error", (K) => {
                this.onError(K)
            });
            if (this.signal)
                if (this.signal.aborted) this.reason = this.signal.reason ?? new tuQ;
                else this.removeAbortListener = HN.addAbortListener(this.signal, () => {
                    if (this.reason = this.signal.reason ?? new tuQ, this.res) HN.destroy(this.res.on("error", HN.nop), this.reason);
                    else if (this.abort) this.abort(this.reason);
                    if (this.removeAbortListener) this.res?.off("close", this.removeAbortListener), this.removeAbortListener(), this.removeAbortListener = null
                })
        }
        onConnect(A, Q) {
            if (this.reason) {
                A(this.reason);
                return
            }
            iJ8(this.callback), this.abort = A, this.context = Q
        }
        onHeaders(A, Q, B, G) {
            let {
                callback: Z,
                opaque: Y,
                abort: J,
                context: X,
                responseHeaders: I,
                highWaterMark: W
            } = this, K = I === "raw" ? HN.parseRawHeaders(Q) : HN.parseHeaders(Q);
            if (A < 200) {
                if (this.onInfo) this.onInfo({
                    statusCode: A,
                    headers: K
                });
                return
            }
            let V = I === "raw" ? HN.parseHeaders(Q) : K,
                H = V["content-type"],
                D = V["content-length"],
                F = new nJ8({
                    resume: B,
                    abort: J,
                    contentType: H,
                    contentLength: this.method !== "HEAD" && D ? Number(D) : null,
                    highWaterMark: W
                });
            if (this.removeAbortListener) F.on("close", this.removeAbortListener);
            if (this.callback = null, this.res = F, Z !== null)
                if (this.throwOnError && A >= 400) this.runInAsyncScope(aJ8, null, {
                    callback: Z,
                    body: F,
                    contentType: H,
                    statusCode: A,
                    statusMessage: G,
                    headers: K
                });
                else this.runInAsyncScope(Z, null, null, {
                    statusCode: A,
                    headers: K,
                    trailers: this.trailers,
                    opaque: Y,
                    body: F,
                    context: X
                })
        }
        onData(A) {
            return this.res.push(A)
        }
        onComplete(A) {
            HN.parseHeaders(A, this.trailers), this.res.push(null)
        }
        onError(A) {
            let {
                res: Q,
                callback: B,
                body: G,
                opaque: Z
            } = this;
            if (B) this.callback = null, queueMicrotask(() => {
                this.runInAsyncScope(B, null, A, {
                    opaque: Z
                })
            });
            if (Q) this.res = null, queueMicrotask(() => {
                HN.destroy(Q, A)
            });
            if (G) this.body = null, HN.destroy(G, A);
            if (this.removeAbortListener) Q?.off("close", this.removeAbortListener), this.removeAbortListener(), this.removeAbortListener = null
        }
    }

    function euQ(A, Q) {
        if (Q === void 0) return new Promise((B, G) => {
            euQ.call(this, A, (Z, Y) => {
                return Z ? G(Z) : B(Y)
            })
        });
        try {
            this.dispatch(A, new Fh1(A, Q))
        } catch (B) {
            if (typeof Q !== "function") throw B;
            let G = A?.opaque;
            queueMicrotask(() => Q(B, {
                opaque: G
            }))
        }
    }
    Eh1.exports = euQ;
    Eh1.exports.RequestHandler = Fh1
});
