var c8Q = U((p8Q) => {
    Object.defineProperty(p8Q, "__esModule", {
        value: !0
    });
    var Ih = CQ(),
        TH4 = KL1(),
        PH4 = HL1(),
        sdA = XK(),
        SH4 = vO(),
        xH4 = u8Q(),
        yH4 = JL1(),
        vH4 = ZL1(),
        kH4 = DU(),
        bH4 = U5A();
    N5A();
    var m8Q = _e();
    class d8Q extends TH4.BaseClient {
        constructor(A) {
            vH4.addTracingExtensions();
            super(A);
            if (A._experiments && A._experiments.metricsAggregator) this.metricsAggregator = new xH4.MetricsAggregator(this)
        }
        eventFromException(A, Q) {
            return Ih.resolvedSyncPromise(Ih.eventFromUnknownInput(SH4.getClient(), this._options.stackParser, A, Q))
        }
        eventFromMessage(A, Q = "info", B) {
            return Ih.resolvedSyncPromise(Ih.eventFromMessage(this._options.stackParser, A, Q, B, this._options.attachStacktrace))
        }
        captureException(A, Q, B) {
            if (this._options.autoSessionTracking && this._sessionFlusher && B) {
                let G = B.getRequestSession();
                if (G && G.status === "ok") G.status = "errored"
            }
            return super.captureException(A, Q, B)
        }
        captureEvent(A, Q, B) {
            if (this._options.autoSessionTracking && this._sessionFlusher && B) {
                if ((A.type || "exception") === "exception" && A.exception && A.exception.values && A.exception.values.length > 0) {
                    let Y = B.getRequestSession();
                    if (Y && Y.status === "ok") Y.status = "errored"
                }
            }
            return super.captureEvent(A, Q, B)
        }
        close(A) {
            if (this._sessionFlusher) this._sessionFlusher.close();
            return super.close(A)
        }
        initSessionFlusher() {
            let {
                release: A,
                environment: Q
            } = this._options;
            if (!A) sdA.DEBUG_BUILD && Ih.logger.warn("Cannot initialise an instance of SessionFlusher if no release is provided!");
            else this._sessionFlusher = new yH4.SessionFlusher(this, {
                release: A,
                environment: Q
            })
        }
        captureCheckIn(A, Q, B) {
            let G = "checkInId" in A && A.checkInId ? A.checkInId : Ih.uuid4();
            if (!this._isEnabled()) return sdA.DEBUG_BUILD && Ih.logger.warn("SDK not enabled, will not capture checkin."), G;
            let Z = this.getOptions(),
                {
                    release: Y,
                    environment: J,
                    tunnel: X
                } = Z,
                I = {
                    check_in_id: G,
                    monitor_slug: A.monitorSlug,
                    status: A.status,
                    release: Y,
                    environment: J
                };
            if ("duration" in A) I.duration = A.duration;
            if (Q) I.monitor_config = {
                schedule: Q.schedule,
                checkin_margin: Q.checkinMargin,
                max_runtime: Q.maxRuntime,
                timezone: Q.timezone
            };
            let [W, K] = this._getTraceInfoFromScope(B);
            if (K) I.contexts = {
                trace: K
            };
            let V = PH4.createCheckInEnvelope(I, W, this.getSdkMetadata(), X, this.getDsn());
            return sdA.DEBUG_BUILD && Ih.logger.info("Sending checkin:", A.monitorSlug, A.status), this._sendEnvelope(V), G
        }
        _captureRequestSession() {
            if (!this._sessionFlusher) sdA.DEBUG_BUILD && Ih.logger.warn("Discarded request mode session because autoSessionTracking option was disabled");
            else this._sessionFlusher.incrementSessionStatusCount()
        }
        _prepareEvent(A, Q, B, G) {
            if (this._options.platform) A.platform = A.platform || this._options.platform;
            if (this._options.runtime) A.contexts = {
                ...A.contexts,
                runtime: (A.contexts || {}).runtime || this._options.runtime
            };
            if (this._options.serverName) A.server_name = A.server_name || this._options.serverName;
            return super._prepareEvent(A, Q, B, G)
        }
        _getTraceInfoFromScope(A) {
            if (!A) return [void 0, void 0];
            let Q = A.getSpan();
            if (Q) return [bH4.getRootSpan(Q) ? m8Q.getDynamicSamplingContextFromSpan(Q) : void 0, kH4.spanToTraceContext(Q)];
            let {
                traceId: B,
                spanId: G,
                parentSpanId: Z,
                dsc: Y
            } = A.getPropagationContext(), J = {
                trace_id: B,
                span_id: G,
                parent_span_id: Z
            };
            if (Y) return [Y, J];
            return [m8Q.getDynamicSamplingContextFromClient(B, this, A), J]
        }
    }
    p8Q.ServerRuntimeClient = d8Q
});
