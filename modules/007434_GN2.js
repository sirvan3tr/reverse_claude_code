var GN2 = U((QN2) => {
    Object.defineProperty(QN2, "__esModule", {
        value: !0
    });
    QN2.PrometheusExporter = void 0;
    var PxA = y9(),
        Hj5 = O3(),
        MK0 = fo(),
        Dj5 = LA("http"),
        Fj5 = OK0(),
        Ej5 = LA("url");
    class em extends MK0.MetricReader {
        static DEFAULT_OPTIONS = {
            host: void 0,
            port: 9464,
            endpoint: "/metrics",
            prefix: "",
            appendTimestamp: !1,
            withResourceConstantLabels: void 0,
            withoutTargetInfo: !1
        };
        _host;
        _port;
        _baseUrl;
        _endpoint;
        _server;
        _prefix;
        _appendTimestamp;
        _serializer;
        _startServerPromise;
        constructor(A = {}, Q = () => {}) {
            super({
                aggregationSelector: (Z) => {
                    return {
                        type: MK0.AggregationType.DEFAULT
                    }
                },
                aggregationTemporalitySelector: (Z) => MK0.AggregationTemporality.CUMULATIVE,
                metricProducers: A.metricProducers
            });
            this._host = A.host || process.env.OTEL_EXPORTER_PROMETHEUS_HOST || em.DEFAULT_OPTIONS.host, this._port = A.port || Number(process.env.OTEL_EXPORTER_PROMETHEUS_PORT) || em.DEFAULT_OPTIONS.port, this._prefix = A.prefix || em.DEFAULT_OPTIONS.prefix, this._appendTimestamp = typeof A.appendTimestamp === "boolean" ? A.appendTimestamp : em.DEFAULT_OPTIONS.appendTimestamp;
            let B = A.withResourceConstantLabels || em.DEFAULT_OPTIONS.withResourceConstantLabels,
                G = A.withoutTargetInfo || em.DEFAULT_OPTIONS.withoutTargetInfo;
            if (this._server = (0, Dj5.createServer)(this._requestHandler).unref(), this._serializer = new Fj5.PrometheusSerializer(this._prefix, this._appendTimestamp, B, G), this._baseUrl = `http://${this._host}:${this._port}/`, this._endpoint = (A.endpoint || em.DEFAULT_OPTIONS.endpoint).replace(/^([^/])/, "/$1"), A.preventServerStart !== !0) this.startServer().then(Q, (Z) => {
                PxA.diag.error(Z), Q(Z)
            });
            else if (Q) queueMicrotask(Q)
        }
        async onForceFlush() {}
        onShutdown() {
            return this.stopServer()
        }
        stopServer() {
            if (!this._server) return PxA.diag.debug("Prometheus stopServer() was called but server was never started."), Promise.resolve();
            else return new Promise((A) => {
                this._server.close((Q) => {
                    if (!Q) PxA.diag.debug("Prometheus exporter was stopped");
                    else if (Q.code !== "ERR_SERVER_NOT_RUNNING")(0, Hj5.globalErrorHandler)(Q);
                    A()
                })
            })
        }
        startServer() {
            return this._startServerPromise ??= new Promise((A, Q) => {
                this._server.once("error", Q), this._server.listen({
                    port: this._port,
                    host: this._host
                }, () => {
                    PxA.diag.debug(`Prometheus exporter server started: ${this._host}:${this._port}/${this._endpoint}`), A()
                })
            }), this._startServerPromise
        }
        getMetricsRequestHandler(A, Q) {
            this._exportMetrics(Q)
        }
        _requestHandler = (A, Q) => {
            if (A.url != null && new Ej5.URL(A.url, this._baseUrl).pathname === this._endpoint) this._exportMetrics(Q);
            else this._notFound(Q)
        };
        _exportMetrics = (A) => {
            A.statusCode = 200, A.setHeader("content-type", "text/plain"), this.collect().then((Q) => {
                let {
                    resourceMetrics: B,
                    errors: G
                } = Q;
                if (G.length) PxA.diag.error("PrometheusExporter: metrics collection errors", ...G);
                A.end(this._serializer.serialize(B))
            }, (Q) => {
                A.end(`# failed to export metrics: ${Q}`)
            })
        };
        _notFound = (A) => {
            A.statusCode = 404, A.end()
        }
    }
    QN2.PrometheusExporter = em
});
