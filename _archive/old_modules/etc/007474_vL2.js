var vL2 = U((xL2) => {
    Object.defineProperty(xL2, "__esModule", {
        value: !0
    });
    xL2.BasicTracerProvider = xL2.ForceFlushState = void 0;
    var JT5 = O3(),
        XT5 = lZA(),
        IT5 = ML2(),
        WT5 = gK0(),
        KT5 = TL2(),
        VT5 = uK0(),
        pVA;
    (function(A) {
        A[A.resolved = 0] = "resolved", A[A.timeout = 1] = "timeout", A[A.error = 2] = "error", A[A.unresolved = 3] = "unresolved"
    })(pVA = xL2.ForceFlushState || (xL2.ForceFlushState = {}));
    class SL2 {
        _config;
        _tracers = new Map;
        _resource;
        _activeSpanProcessor;
        constructor(A = {}) {
            let Q = (0, JT5.merge)({}, (0, WT5.loadDefaultConfig)(), (0, VT5.reconfigureLimits)(A));
            this._resource = Q.resource ?? (0, XT5.defaultResource)(), this._config = Object.assign({}, Q, {
                resource: this._resource
            });
            let B = [];
            if (A.spanProcessors?.length) B.push(...A.spanProcessors);
            this._activeSpanProcessor = new KT5.MultiSpanProcessor(B)
        }
        getTracer(A, Q, B) {
            let G = `${A}@${Q||""}:${B?.schemaUrl||""}`;
            if (!this._tracers.has(G)) this._tracers.set(G, new IT5.Tracer({
                name: A,
                version: Q,
                schemaUrl: B?.schemaUrl
            }, this._config, this._resource, this._activeSpanProcessor));
            return this._tracers.get(G)
        }
        forceFlush() {
            let A = this._config.forceFlushTimeoutMillis,
                Q = this._activeSpanProcessor._spanProcessors.map((B) => {
                    return new Promise((G) => {
                        let Z, Y = setTimeout(() => {
                            G(Error(`Span processor did not completed within timeout period of ${A} ms`)), Z = pVA.timeout
                        }, A);
                        B.forceFlush().then(() => {
                            if (clearTimeout(Y), Z !== pVA.timeout) Z = pVA.resolved, G(Z)
                        }).catch((J) => {
                            clearTimeout(Y), Z = pVA.error, G(J)
                        })
                    })
                });
            return new Promise((B, G) => {
                Promise.all(Q).then((Z) => {
                    let Y = Z.filter((J) => J !== pVA.resolved);
                    if (Y.length > 0) G(Y);
                    else B()
                }).catch((Z) => G([Z]))
            })
        }
        shutdown() {
            return this._activeSpanProcessor.shutdown()
        }
    }
    xL2.BasicTracerProvider = SL2
});
