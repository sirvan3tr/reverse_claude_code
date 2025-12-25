var ImQ = U((bAG, XmQ) => {
    var eJ8 = LA("node:assert"),
        {
            finished: AX8,
            PassThrough: QX8
        } = LA("node:stream"),
        {
            InvalidArgumentError: nGA,
            InvalidReturnValueError: BX8
        } = o7(),
        uj = N3(),
        {
            getResolveErrorBodyCallback: GX8
        } = Dh1(),
        {
            AsyncResource: ZX8
        } = LA("node:async_hooks"),
        {
            addSignal: YX8,
            removeSignal: ZmQ
        } = dwA();
    class YmQ extends ZX8 {
        constructor(A, Q, B) {
            if (!A || typeof A !== "object") throw new nGA("invalid opts");
            let {
                signal: G,
                method: Z,
                opaque: Y,
                body: J,
                onInfo: X,
                responseHeaders: I,
                throwOnError: W
            } = A;
            try {
                if (typeof B !== "function") throw new nGA("invalid callback");
                if (typeof Q !== "function") throw new nGA("invalid factory");
                if (G && typeof G.on !== "function" && typeof G.addEventListener !== "function") throw new nGA("signal must be an EventEmitter or EventTarget");
                if (Z === "CONNECT") throw new nGA("invalid method");
                if (X && typeof X !== "function") throw new nGA("invalid onInfo callback");
                super("UNDICI_STREAM")
            } catch (K) {
                if (uj.isStream(J)) uj.destroy(J.on("error", uj.nop), K);
                throw K
            }
            if (this.responseHeaders = I || null, this.opaque = Y || null, this.factory = Q, this.callback = B, this.res = null, this.abort = null, this.context = null, this.trailers = null, this.body = J, this.onInfo = X || null, this.throwOnError = W || !1, uj.isStream(J)) J.on("error", (K) => {
                this.onError(K)
            });
            YX8(this, G)
        }
        onConnect(A, Q) {
            if (this.reason) {
                A(this.reason);
                return
            }
            eJ8(this.callback), this.abort = A, this.context = Q
        }
        onHeaders(A, Q, B, G) {
            let {
                factory: Z,
                opaque: Y,
                context: J,
                callback: X,
                responseHeaders: I
            } = this, W = I === "raw" ? uj.parseRawHeaders(Q) : uj.parseHeaders(Q);
            if (A < 200) {
                if (this.onInfo) this.onInfo({
                    statusCode: A,
                    headers: W
                });
                return
            }
            this.factory = null;
            let K;
            if (this.throwOnError && A >= 400) {
                let D = (I === "raw" ? uj.parseHeaders(Q) : W)["content-type"];
                K = new QX8, this.callback = null, this.runInAsyncScope(GX8, null, {
                    callback: X,
                    body: K,
                    contentType: D,
                    statusCode: A,
                    statusMessage: G,
                    headers: W
                })
            } else {
                if (Z === null) return;
                if (K = this.runInAsyncScope(Z, null, {
                        statusCode: A,
                        headers: W,
                        opaque: Y,
                        context: J
                    }), !K || typeof K.write !== "function" || typeof K.end !== "function" || typeof K.on !== "function") throw new BX8("expected Writable");
                AX8(K, {
                    readable: !1
                }, (H) => {
                    let {
                        callback: D,
                        res: F,
                        opaque: E,
                        trailers: z,
                        abort: $
                    } = this;
                    if (this.res = null, H || !F.readable) uj.destroy(F, H);
                    if (this.callback = null, this.runInAsyncScope(D, null, H || null, {
                            opaque: E,
                            trailers: z
                        }), H) $()
                })
            }
            return K.on("drain", B), this.res = K, (K.writableNeedDrain !== void 0 ? K.writableNeedDrain : K._writableState?.needDrain) !== !0
        }
        onData(A) {
            let {
                res: Q
            } = this;
            return Q ? Q.write(A) : !0
        }
        onComplete(A) {
            let {
                res: Q
            } = this;
            if (ZmQ(this), !Q) return;
            this.trailers = uj.parseHeaders(A), Q.end()
        }
        onError(A) {
            let {
                res: Q,
                callback: B,
                opaque: G,
                body: Z
            } = this;
            if (ZmQ(this), this.factory = null, Q) this.res = null, uj.destroy(Q, A);
            else if (B) this.callback = null, queueMicrotask(() => {
                this.runInAsyncScope(B, null, A, {
                    opaque: G
                })
            });
            if (Z) this.body = null, uj.destroy(Z, A)
        }
    }

    function JmQ(A, Q, B) {
        if (B === void 0) return new Promise((G, Z) => {
            JmQ.call(this, A, Q, (Y, J) => {
                return Y ? Z(Y) : G(J)
            })
        });
        try {
            this.dispatch(A, new YmQ(A, Q, B))
        } catch (G) {
            if (typeof B !== "function") throw G;
            let Z = A?.opaque;
            queueMicrotask(() => B(G, {
                opaque: Z
            }))
        }
    }
    XmQ.exports = JmQ
});
