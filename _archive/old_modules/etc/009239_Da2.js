var Da2 = U((Va2) => {
    Object.defineProperty(Va2, "__esModule", {
        value: !0
    });
    Va2.Publisher = void 0;
    var Me5 = Ks(),
        Re5 = en2(),
        _e5 = UDA(),
        je5 = Ya2(),
        Te5 = Ia2();

    function Pe5(A) {
        return new Promise((Q) => setTimeout(Q, A))
    }

    function KkA() {}
    class Ka2 {
        constructor({
            host: A,
            path: Q,
            maxRetries: B,
            flushAt: G,
            flushInterval: Z,
            writeKey: Y,
            httpRequestTimeout: J,
            httpClient: X,
            disable: I
        }, W) {
            this._emitter = W, this._maxRetries = B, this._flushAt = Math.max(G, 1), this._flushInterval = Z, this._auth = (0, Te5.b64encode)(`${Y}:`), this._url = (0, Re5.tryCreateFormattedUrl)(A ?? "https://api.segment.io", Q ?? "/v1/batch"), this._httpRequestTimeout = J ?? 1e4, this._disable = Boolean(I), this._httpClient = X
        }
        createBatch() {
            this.pendingFlushTimeout && clearTimeout(this.pendingFlushTimeout);
            let A = new je5.ContextBatch(this._flushAt);
            return this._batch = A, this.pendingFlushTimeout = setTimeout(() => {
                if (A === this._batch) this._batch = void 0;
                if (this.pendingFlushTimeout = void 0, A.length) this.send(A).catch(KkA)
            }, this._flushInterval), A
        }
        clearBatch() {
            this.pendingFlushTimeout && clearTimeout(this.pendingFlushTimeout), this._batch = void 0
        }
        flush(A) {
            if (!A) return;
            if (this._flushPendingItemsCount = A, !this._batch) return;
            if (this._batch.length === A) this.send(this._batch).catch(KkA), this.clearBatch()
        }
        enqueue(A) {
            let Q = this._batch ?? this.createBatch(),
                {
                    promise: B,
                    resolve: G
                } = (0, _e5.createDeferred)(),
                Z = {
                    context: A,
                    resolver: G
                };
            if (Q.tryAdd(Z).success) {
                let I = Q.length === this._flushPendingItemsCount;
                if (Q.length === this._flushAt || I) this.send(Q).catch(KkA), this.clearBatch();
                return B
            }
            if (Q.length) this.send(Q).catch(KkA), this.clearBatch();
            let J = this.createBatch(),
                X = J.tryAdd(Z);
            if (X.success) {
                if (J.length === this._flushPendingItemsCount) this.send(J).catch(KkA), this.clearBatch();
                return B
            } else return A.setFailedDelivery({
                reason: Error(X.message)
            }), Promise.resolve(A)
        }
        async send(A) {
            if (this._flushPendingItemsCount) this._flushPendingItemsCount -= A.length;
            let Q = A.getEvents(),
                B = this._maxRetries + 1,
                G = 0;
            while (G < B) {
                G++;
                let Z;
                try {
                    if (this._disable) return A.resolveEvents();
                    let Y = {
                        url: this._url,
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Basic ${this._auth}`,
                            "User-Agent": "analytics-node-next/latest"
                        },
                        data: {
                            batch: Q,
                            sentAt: new Date
                        },
                        httpRequestTimeout: this._httpRequestTimeout
                    };
                    this._emitter.emit("http_request", {
                        body: Y.data,
                        method: Y.method,
                        url: Y.url,
                        headers: Y.headers
                    });
                    let J = await this._httpClient.makeRequest(Y);
                    if (J.status >= 200 && J.status < 300) {
                        A.resolveEvents();
                        return
                    } else if (J.status === 400) {
                        Wa2(A, Error(`[${J.status}] ${J.statusText}`));
                        return
                    } else Z = Error(`[${J.status}] ${J.statusText}`)
                } catch (Y) {
                    Z = Y
                }
                if (G === B) {
                    Wa2(A, Z);
                    return
                }
                await Pe5((0, Me5.backoff)({
                    attempt: G,
                    minTimeout: 25,
                    maxTimeout: 1000
                }))
            }
        }
    }
    Va2.Publisher = Ka2;

    function Wa2(A, Q) {
        A.getContexts().forEach((B) => B.setFailedDelivery({
            reason: Q
        })), A.resolveEvents()
    }
});
