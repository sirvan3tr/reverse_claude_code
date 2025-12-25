var DwA = U((BAG, PfQ) => {
    var G58 = LA("node:net"),
        RfQ = LA("node:assert"),
        TfQ = N3(),
        {
            InvalidArgumentError: Z58,
            ConnectTimeoutError: Y58
        } = o7(),
        vaA = Wf1();

    function _fQ() {}
    var Kf1, Vf1;
    if (global.FinalizationRegistry && !(process.env.NODE_V8_COVERAGE || process.env.UNDICI_NO_FG)) Vf1 = class {
        constructor(Q) {
            this._maxCachedSessions = Q, this._sessionCache = new Map, this._sessionRegistry = new global.FinalizationRegistry((B) => {
                if (this._sessionCache.size < this._maxCachedSessions) return;
                let G = this._sessionCache.get(B);
                if (G !== void 0 && G.deref() === void 0) this._sessionCache.delete(B)
            })
        }
        get(Q) {
            let B = this._sessionCache.get(Q);
            return B ? B.deref() : null
        }
        set(Q, B) {
            if (this._maxCachedSessions === 0) return;
            this._sessionCache.set(Q, new WeakRef(B)), this._sessionRegistry.register(B, Q)
        }
    };
    else Vf1 = class {
        constructor(Q) {
            this._maxCachedSessions = Q, this._sessionCache = new Map
        }
        get(Q) {
            return this._sessionCache.get(Q)
        }
        set(Q, B) {
            if (this._maxCachedSessions === 0) return;
            if (this._sessionCache.size >= this._maxCachedSessions) {
                let {
                    value: G
                } = this._sessionCache.keys().next();
                this._sessionCache.delete(G)
            }
            this._sessionCache.set(Q, B)
        }
    };

    function J58({
        allowH2: A,
        maxCachedSessions: Q,
        socketPath: B,
        timeout: G,
        session: Z,
        ...Y
    }) {
        if (Q != null && (!Number.isInteger(Q) || Q < 0)) throw new Z58("maxCachedSessions must be a positive integer or zero");
        let J = {
                path: B,
                ...Y
            },
            X = new Vf1(Q == null ? 100 : Q);
        return G = G == null ? 1e4 : G, A = A != null ? A : !1,
            function({
                hostname: W,
                host: K,
                protocol: V,
                port: H,
                servername: D,
                localAddress: F,
                httpSocket: E
            }, z) {
                let $;
                if (V === "https:") {
                    if (!Kf1) Kf1 = LA("node:tls");
                    D = D || J.servername || TfQ.getServerName(K) || null;
                    let N = D || W;
                    RfQ(N);
                    let M = Z || X.get(N) || null;
                    H = H || 443, $ = Kf1.connect({
                        highWaterMark: 16384,
                        ...J,
                        servername: D,
                        session: M,
                        localAddress: F,
                        ALPNProtocols: A ? ["http/1.1", "h2"] : ["http/1.1"],
                        socket: E,
                        port: H,
                        host: W
                    }), $.on("session", function(R) {
                        X.set(N, R)
                    })
                } else RfQ(!E, "httpSocket can only be sent on TLS update"), H = H || 80, $ = G58.connect({
                    highWaterMark: 65536,
                    ...J,
                    localAddress: F,
                    port: H,
                    host: W
                });
                if (J.keepAlive == null || J.keepAlive) {
                    let N = J.keepAliveInitialDelay === void 0 ? 60000 : J.keepAliveInitialDelay;
                    $.setKeepAlive(!0, N)
                }
                let L = X58(new WeakRef($), {
                    timeout: G,
                    hostname: W,
                    port: H
                });
                return $.setNoDelay(!0).once(V === "https:" ? "secureConnect" : "connect", function() {
                    if (queueMicrotask(L), z) {
                        let N = z;
                        z = null, N(null, this)
                    }
                }).on("error", function(N) {
                    if (queueMicrotask(L), z) {
                        let M = z;
                        z = null, M(N)
                    }
                }), $
            }
    }
    var X58 = process.platform === "win32" ? (A, Q) => {
        if (!Q.timeout) return _fQ;
        let B = null,
            G = null,
            Z = vaA.setFastTimeout(() => {
                B = setImmediate(() => {
                    G = setImmediate(() => jfQ(A.deref(), Q))
                })
            }, Q.timeout);
        return () => {
            vaA.clearFastTimeout(Z), clearImmediate(B), clearImmediate(G)
        }
    } : (A, Q) => {
        if (!Q.timeout) return _fQ;
        let B = null,
            G = vaA.setFastTimeout(() => {
                B = setImmediate(() => {
                    jfQ(A.deref(), Q)
                })
            }, Q.timeout);
        return () => {
            vaA.clearFastTimeout(G), clearImmediate(B)
        }
    };

    function jfQ(A, Q) {
        if (A == null) return;
        let B = "Connect Timeout Error";
        if (Array.isArray(A.autoSelectFamilyAttemptedAddresses)) B += ` (attempted addresses: ${A.autoSelectFamilyAttemptedAddresses.join(", ")},`;
        else B += ` (attempted address: ${Q.hostname}:${Q.port},`;
        B += ` timeout: ${Q.timeout}ms)`, TfQ.destroy(A, new Y58(B))
    }
    PfQ.exports = J58
});
