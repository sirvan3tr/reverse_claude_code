var ddA = U((X8Q) => {
    Object.defineProperty(X8Q, "__esModule", {
        value: !0
    });
    var M5A = CQ(),
        udA = XK(),
        DK4 = cx(),
        FK4 = $CA(),
        wCA = UCA(),
        mdA = DU(),
        Z8Q = _e(),
        Y8Q = gdA(),
        EK4 = hdA();
    class J8Q extends Y8Q.Span {
        constructor(A, Q) {
            super(A);
            this._contexts = {}, this._hub = Q || DK4.getCurrentHub(), this._name = A.name || "", this._metadata = {
                ...A.metadata
            }, this._trimEnd = A.trimEnd, this.transaction = this;
            let B = this._metadata.dynamicSamplingContext;
            if (B) this._frozenDynamicSamplingContext = {
                ...B
            }
        }
        get name() {
            return this._name
        }
        set name(A) {
            this.setName(A)
        }
        get metadata() {
            return {
                source: "custom",
                spanMetadata: {},
                ...this._metadata,
                ...this._attributes[wCA.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] && {
                    source: this._attributes[wCA.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]
                },
                ...this._attributes[wCA.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE] && {
                    sampleRate: this._attributes[wCA.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE]
                }
            }
        }
        set metadata(A) {
            this._metadata = A
        }
        setName(A, Q = "custom") {
            this._name = A, this.setAttribute(wCA.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, Q)
        }
        updateName(A) {
            return this._name = A, this
        }
        initSpanRecorder(A = 1000) {
            if (!this.spanRecorder) this.spanRecorder = new Y8Q.SpanRecorder(A);
            this.spanRecorder.add(this)
        }
        setContext(A, Q) {
            if (Q === null) delete this._contexts[A];
            else this._contexts[A] = Q
        }
        setMeasurement(A, Q, B = "") {
            this._measurements[A] = {
                value: Q,
                unit: B
            }
        }
        setMetadata(A) {
            this._metadata = {
                ...this._metadata,
                ...A
            }
        }
        end(A) {
            let Q = mdA.spanTimeInputToSeconds(A),
                B = this._finishTransaction(Q);
            if (!B) return;
            return this._hub.captureEvent(B)
        }
        toContext() {
            let A = super.toContext();
            return M5A.dropUndefinedKeys({
                ...A,
                name: this._name,
                trimEnd: this._trimEnd
            })
        }
        updateWithContext(A) {
            return super.updateWithContext(A), this._name = A.name || "", this._trimEnd = A.trimEnd, this
        }
        getDynamicSamplingContext() {
            return Z8Q.getDynamicSamplingContextFromSpan(this)
        }
        setHub(A) {
            this._hub = A
        }
        getProfileId() {
            if (this._contexts !== void 0 && this._contexts.profile !== void 0) return this._contexts.profile.profile_id;
            return
        }
        _finishTransaction(A) {
            if (this._endTime !== void 0) return;
            if (!this._name) udA.DEBUG_BUILD && M5A.logger.warn("Transaction has no name, falling back to `<unlabeled transaction>`."), this._name = "<unlabeled transaction>";
            super.end(A);
            let Q = this._hub.getClient();
            if (Q && Q.emit) Q.emit("finishTransaction", this);
            if (this._sampled !== !0) {
                if (udA.DEBUG_BUILD && M5A.logger.log("[Tracing] Discarding transaction because its trace was not chosen to be sampled."), Q) Q.recordDroppedEvent("sample_rate", "transaction");
                return
            }
            let B = this.spanRecorder ? this.spanRecorder.spans.filter((W) => W !== this && mdA.spanToJSON(W).timestamp) : [];
            if (this._trimEnd && B.length > 0) {
                let W = B.map((K) => mdA.spanToJSON(K).timestamp).filter(Boolean);
                this._endTime = W.reduce((K, V) => {
                    return K > V ? K : V
                })
            }
            let {
                scope: G,
                isolationScope: Z
            } = EK4.getCapturedScopesOnSpan(this), {
                metadata: Y
            } = this, {
                source: J
            } = Y, X = {
                contexts: {
                    ...this._contexts,
                    trace: mdA.spanToTraceContext(this)
                },
                spans: B,
                start_timestamp: this._startTime,
                tags: this.tags,
                timestamp: this._endTime,
                transaction: this._name,
                type: "transaction",
                sdkProcessingMetadata: {
                    ...Y,
                    capturedSpanScope: G,
                    capturedSpanIsolationScope: Z,
                    ...M5A.dropUndefinedKeys({
                        dynamicSamplingContext: Z8Q.getDynamicSamplingContextFromSpan(this)
                    })
                },
                _metrics_summary: FK4.getMetricSummaryJsonForSpan(this),
                ...J && {
                    transaction_info: {
                        source: J
                    }
                }
            };
            if (Object.keys(this._measurements).length > 0) udA.DEBUG_BUILD && M5A.logger.log("[Measurements] Adding measurements to transaction", JSON.stringify(this._measurements, void 0, 2)), X.measurements = this._measurements;
            return udA.DEBUG_BUILD && M5A.logger.log(`[Tracing] Finishing ${this.op} transaction: ${this._name}.`), X
        }
    }
    X8Q.Transaction = J8Q
});
