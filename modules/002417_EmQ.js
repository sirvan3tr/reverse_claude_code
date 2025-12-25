var EmQ = U((fAG, FmQ) => {
    var {
        Readable: KmQ,
        Duplex: JX8,
        PassThrough: XX8
    } = LA("node:stream"), {
        InvalidArgumentError: pwA,
        InvalidReturnValueError: IX8,
        RequestAbortedError: zh1
    } = o7(), DM = N3(), {
        AsyncResource: WX8
    } = LA("node:async_hooks"), {
        addSignal: KX8,
        removeSignal: VX8
    } = dwA(), WmQ = LA("node:assert"), aGA = Symbol("resume");
    class VmQ extends KmQ {
        constructor() {
            super({
                autoDestroy: !0
            });
            this[aGA] = null
        }
        _read() {
            let {
                [aGA]: A
            } = this;
            if (A) this[aGA] = null, A()
        }
        _destroy(A, Q) {
            this._read(), Q(A)
        }
    }
    class HmQ extends KmQ {
        constructor(A) {
            super({
                autoDestroy: !0
            });
            this[aGA] = A
        }
        _read() {
            this[aGA]()
        }
        _destroy(A, Q) {
            if (!A && !this._readableState.endEmitted) A = new zh1;
            Q(A)
        }
    }
    class DmQ extends WX8 {
        constructor(A, Q) {
            if (!A || typeof A !== "object") throw new pwA("invalid opts");
            if (typeof Q !== "function") throw new pwA("invalid handler");
            let {
                signal: B,
                method: G,
                opaque: Z,
                onInfo: Y,
                responseHeaders: J
            } = A;
            if (B && typeof B.on !== "function" && typeof B.addEventListener !== "function") throw new pwA("signal must be an EventEmitter or EventTarget");
            if (G === "CONNECT") throw new pwA("invalid method");
            if (Y && typeof Y !== "function") throw new pwA("invalid onInfo callback");
            super("UNDICI_PIPELINE");
            this.opaque = Z || null, this.responseHeaders = J || null, this.handler = Q, this.abort = null, this.context = null, this.onInfo = Y || null, this.req = new VmQ().on("error", DM.nop), this.ret = new JX8({
                readableObjectMode: A.objectMode,
                autoDestroy: !0,
                read: () => {
                    let {
                        body: X
                    } = this;
                    if (X?.resume) X.resume()
                },
                write: (X, I, W) => {
                    let {
                        req: K
                    } = this;
                    if (K.push(X, I) || K._readableState.destroyed) W();
                    else K[aGA] = W
                },
                destroy: (X, I) => {
                    let {
                        body: W,
                        req: K,
                        res: V,
                        ret: H,
                        abort: D
                    } = this;
                    if (!X && !H._readableState.endEmitted) X = new zh1;
                    if (D && X) D();
                    DM.destroy(W, X), DM.destroy(K, X), DM.destroy(V, X), VX8(this), I(X)
                }
            }).on("prefinish", () => {
                let {
                    req: X
                } = this;
                X.push(null)
            }), this.res = null, KX8(this, B)
        }
        onConnect(A, Q) {
            let {
                ret: B,
                res: G
            } = this;
            if (this.reason) {
                A(this.reason);
                return
            }
            WmQ(!G, "pipeline cannot be retried"), WmQ(!B.destroyed), this.abort = A, this.context = Q
        }
        onHeaders(A, Q, B) {
            let {
                opaque: G,
                handler: Z,
                context: Y
            } = this;
            if (A < 200) {
                if (this.onInfo) {
                    let X = this.responseHeaders === "raw" ? DM.parseRawHeaders(Q) : DM.parseHeaders(Q);
                    this.onInfo({
                        statusCode: A,
                        headers: X
                    })
                }
                return
            }
            this.res = new HmQ(B);
            let J;
            try {
                this.handler = null;
                let X = this.responseHeaders === "raw" ? DM.parseRawHeaders(Q) : DM.parseHeaders(Q);
                J = this.runInAsyncScope(Z, null, {
                    statusCode: A,
                    headers: X,
                    opaque: G,
                    body: this.res,
                    context: Y
                })
            } catch (X) {
                throw this.res.on("error", DM.nop), X
            }
            if (!J || typeof J.on !== "function") throw new IX8("expected Readable");
            J.on("data", (X) => {
                let {
                    ret: I,
                    body: W
                } = this;
                if (!I.push(X) && W.pause) W.pause()
            }).on("error", (X) => {
                let {
                    ret: I
                } = this;
                DM.destroy(I, X)
            }).on("end", () => {
                let {
                    ret: X
                } = this;
                X.push(null)
            }).on("close", () => {
                let {
                    ret: X
                } = this;
                if (!X._readableState.ended) DM.destroy(X, new zh1)
            }), this.body = J
        }
        onData(A) {
            let {
                res: Q
            } = this;
            return Q.push(A)
        }
        onComplete(A) {
            let {
                res: Q
            } = this;
            Q.push(null)
        }
        onError(A) {
            let {
                ret: Q
            } = this;
            this.handler = null, DM.destroy(Q, A)
        }
    }

    function HX8(A, Q) {
        try {
            let B = new DmQ(A, Q);
            return this.dispatch({
                ...A,
                body: B.req
            }, B), B.ret
        } catch (B) {
            return new XX8().destroy(B)
        }
    }
    FmQ.exports = HX8
});
