var wU0 = U((Qo2) => {
    Object.defineProperty(Qo2, "__esModule", {
        value: !0
    });
    Qo2.Analytics = void 0;
    var sa2 = Ks(),
        ZA7 = an2(),
        YA7 = FU0(),
        JA7 = Ua2(),
        XA7 = Ra2(),
        IA7 = xa2(),
        WA7 = ba2(),
        ta2 = WK1(),
        KA7 = da2(),
        ea2 = UU0();
    class Ao2 extends WA7.NodeEmitter {
        constructor(A) {
            super();
            this._isClosed = !1, this._pendingEvents = 0, this._isFlushing = !1, (0, ZA7.validateSettings)(A), this._eventFactory = new XA7.NodeEventFactory, this._queue = new KA7.NodeEventQueue;
            let Q = A.flushInterval ?? 1e4;
            this._closeAndFlushDefaultTimeout = Q * 1.25;
            let {
                plugin: B,
                publisher: G
            } = (0, JA7.createConfiguredNodePlugin)({
                writeKey: A.writeKey,
                host: A.host,
                path: A.path,
                maxRetries: A.maxRetries ?? 3,
                flushAt: A.flushAt ?? A.maxEventsInBatch ?? 15,
                httpRequestTimeout: A.httpRequestTimeout,
                disable: A.disable,
                flushInterval: Q,
                httpClient: typeof A.httpClient === "function" ? new ea2.FetchHTTPClient(A.httpClient) : A.httpClient ?? new ea2.FetchHTTPClient
            }, this);
            this._publisher = G, this.ready = this.register(B).then(() => {
                return
            }), this.emit("initialize", A), (0, sa2.bindAll)(this)
        }
        get VERSION() {
            return YA7.version
        }
        closeAndFlush({
            timeout: A = this._closeAndFlushDefaultTimeout
        } = {}) {
            return this.flush({
                timeout: A,
                close: !0
            })
        }
        async flush({
            timeout: A,
            close: Q = !1
        } = {}) {
            if (this._isFlushing) {
                console.warn("Overlapping flush calls detected. Please wait for the previous flush to finish before calling .flush again");
                return
            } else this._isFlushing = !0;
            if (Q) this._isClosed = !0;
            this._publisher.flush(this._pendingEvents);
            let B = new Promise((G) => {
                if (!this._pendingEvents) G();
                else this.once("drained", () => {
                    G()
                })
            }).finally(() => {
                this._isFlushing = !1
            });
            return A ? (0, sa2.pTimeout)(B, A).catch(() => {
                return
            }) : B
        }
        _dispatch(A, Q) {
            if (this._isClosed) {
                this.emit("call_after_close", A);
                return
            }
            this._pendingEvents++, (0, IA7.dispatchAndEmit)(A, this._queue, this, Q).catch((B) => B).finally(() => {
                if (this._pendingEvents--, !this._pendingEvents) this.emit("drained")
            })
        }
        alias({
            userId: A,
            previousId: Q,
            context: B,
            timestamp: G,
            integrations: Z
        }, Y) {
            let J = this._eventFactory.alias(A, Q, {
                context: B,
                integrations: Z,
                timestamp: G
            });
            this._dispatch(J, Y)
        }
        group({
            timestamp: A,
            groupId: Q,
            userId: B,
            anonymousId: G,
            traits: Z = {},
            context: Y,
            integrations: J
        }, X) {
            let I = this._eventFactory.group(Q, Z, {
                context: Y,
                anonymousId: G,
                userId: B,
                timestamp: A,
                integrations: J
            });
            this._dispatch(I, X)
        }
        identify({
            userId: A,
            anonymousId: Q,
            traits: B = {},
            context: G,
            timestamp: Z,
            integrations: Y
        }, J) {
            let X = this._eventFactory.identify(A, B, {
                context: G,
                anonymousId: Q,
                userId: A,
                timestamp: Z,
                integrations: Y
            });
            this._dispatch(X, J)
        }
        page({
            userId: A,
            anonymousId: Q,
            category: B,
            name: G,
            properties: Z,
            context: Y,
            timestamp: J,
            integrations: X
        }, I) {
            let W = this._eventFactory.page(B ?? null, G ?? null, Z, {
                context: Y,
                anonymousId: Q,
                userId: A,
                timestamp: J,
                integrations: X
            });
            this._dispatch(W, I)
        }
        screen({
            userId: A,
            anonymousId: Q,
            category: B,
            name: G,
            properties: Z,
            context: Y,
            timestamp: J,
            integrations: X
        }, I) {
            let W = this._eventFactory.screen(B ?? null, G ?? null, Z, {
                context: Y,
                anonymousId: Q,
                userId: A,
                timestamp: J,
                integrations: X
            });
            this._dispatch(W, I)
        }
        track({
            userId: A,
            anonymousId: Q,
            event: B,
            properties: G,
            context: Z,
            timestamp: Y,
            integrations: J
        }, X) {
            let I = this._eventFactory.track(B, G, {
                context: Z,
                userId: A,
                anonymousId: Q,
                timestamp: Y,
                integrations: J
            });
            this._dispatch(I, X)
        }
        register(...A) {
            return this._queue.criticalTasks.run(async () => {
                let Q = ta2.Context.system(),
                    B = A.map((G) => this._queue.register(Q, G, this));
                await Promise.all(B), this.emit("register", A.map((G) => G.name))
            })
        }
        async deregister(...A) {
            let Q = ta2.Context.system(),
                B = A.map((G) => {
                    let Z = this._queue.plugins.find((Y) => Y.name === G);
                    if (Z) return this._queue.deregister(Q, Z, this);
                    else Q.log("warn", `plugin ${G} not found`)
                });
            await Promise.all(B), this.emit("deregister", A)
        }
    }
    Qo2.Analytics = Ao2
});
