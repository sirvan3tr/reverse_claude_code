var gdA = U((G8Q) => {
    Object.defineProperty(G8Q, "__esModule", {
        value: !0
    });
    var Te = CQ(),
        A8Q = XK(),
        WK4 = $CA(),
        Jh = UCA(),
        Q8Q = U5A(),
        O5A = DU(),
        KK4 = N5A();
    class B8Q {
        constructor(A = 1000) {
            this._maxlen = A, this.spans = []
        }
        add(A) {
            if (this.spans.length > this._maxlen) A.spanRecorder = void 0;
            else this.spans.push(A)
        }
    }
    class AL1 {
        constructor(A = {}) {
            if (this._traceId = A.traceId || Te.uuid4(), this._spanId = A.spanId || Te.uuid4().substring(16), this._startTime = A.startTimestamp || Te.timestampInSeconds(), this.tags = A.tags ? {
                    ...A.tags
                } : {}, this.data = A.data ? {
                    ...A.data
                } : {}, this.instrumenter = A.instrumenter || "sentry", this._attributes = {}, this.setAttributes({
                    [Jh.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: A.origin || "manual",
                    [Jh.SEMANTIC_ATTRIBUTE_SENTRY_OP]: A.op,
                    ...A.attributes
                }), this._name = A.name || A.description, A.parentSpanId) this._parentSpanId = A.parentSpanId;
            if ("sampled" in A) this._sampled = A.sampled;
            if (A.status) this._status = A.status;
            if (A.endTimestamp) this._endTime = A.endTimestamp;
            if (A.exclusiveTime !== void 0) this._exclusiveTime = A.exclusiveTime;
            this._measurements = A.measurements ? {
                ...A.measurements
            } : {}
        }
        get name() {
            return this._name || ""
        }
        set name(A) {
            this.updateName(A)
        }
        get description() {
            return this._name
        }
        set description(A) {
            this._name = A
        }
        get traceId() {
            return this._traceId
        }
        set traceId(A) {
            this._traceId = A
        }
        get spanId() {
            return this._spanId
        }
        set spanId(A) {
            this._spanId = A
        }
        set parentSpanId(A) {
            this._parentSpanId = A
        }
        get parentSpanId() {
            return this._parentSpanId
        }
        get sampled() {
            return this._sampled
        }
        set sampled(A) {
            this._sampled = A
        }
        get attributes() {
            return this._attributes
        }
        set attributes(A) {
            this._attributes = A
        }
        get startTimestamp() {
            return this._startTime
        }
        set startTimestamp(A) {
            this._startTime = A
        }
        get endTimestamp() {
            return this._endTime
        }
        set endTimestamp(A) {
            this._endTime = A
        }
        get status() {
            return this._status
        }
        set status(A) {
            this._status = A
        }
        get op() {
            return this._attributes[Jh.SEMANTIC_ATTRIBUTE_SENTRY_OP]
        }
        set op(A) {
            this.setAttribute(Jh.SEMANTIC_ATTRIBUTE_SENTRY_OP, A)
        }
        get origin() {
            return this._attributes[Jh.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]
        }
        set origin(A) {
            this.setAttribute(Jh.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN, A)
        }
        spanContext() {
            let {
                _spanId: A,
                _traceId: Q,
                _sampled: B
            } = this;
            return {
                spanId: A,
                traceId: Q,
                traceFlags: B ? O5A.TRACE_FLAG_SAMPLED : O5A.TRACE_FLAG_NONE
            }
        }
        startChild(A) {
            let Q = new AL1({
                ...A,
                parentSpanId: this._spanId,
                sampled: this._sampled,
                traceId: this._traceId
            });
            if (Q.spanRecorder = this.spanRecorder, Q.spanRecorder) Q.spanRecorder.add(Q);
            let B = Q8Q.getRootSpan(this);
            if (Q.transaction = B, A8Q.DEBUG_BUILD && B) {
                let G = A && A.op || "< unknown op >",
                    Z = O5A.spanToJSON(Q).description || "< unknown name >",
                    Y = B.spanContext().spanId,
                    J = `[Tracing] Starting '${G}' span on transaction '${Z}' (${Y}).`;
                Te.logger.log(J), this._logMessage = J
            }
            return Q
        }
        setTag(A, Q) {
            return this.tags = {
                ...this.tags,
                [A]: Q
            }, this
        }
        setData(A, Q) {
            return this.data = {
                ...this.data,
                [A]: Q
            }, this
        }
        setAttribute(A, Q) {
            if (Q === void 0) delete this._attributes[A];
            else this._attributes[A] = Q
        }
        setAttributes(A) {
            Object.keys(A).forEach((Q) => this.setAttribute(Q, A[Q]))
        }
        setStatus(A) {
            return this._status = A, this
        }
        setHttpStatus(A) {
            return KK4.setHttpStatus(this, A), this
        }
        setName(A) {
            this.updateName(A)
        }
        updateName(A) {
            return this._name = A, this
        }
        isSuccess() {
            return this._status === "ok"
        }
        finish(A) {
            return this.end(A)
        }
        end(A) {
            if (this._endTime) return;
            let Q = Q8Q.getRootSpan(this);
            if (A8Q.DEBUG_BUILD && Q && Q.spanContext().spanId !== this._spanId) {
                let B = this._logMessage;
                if (B) Te.logger.log(B.replace("Starting", "Finishing"))
            }
            this._endTime = O5A.spanTimeInputToSeconds(A)
        }
        toTraceparent() {
            return O5A.spanToTraceHeader(this)
        }
        toContext() {
            return Te.dropUndefinedKeys({
                data: this._getData(),
                description: this._name,
                endTimestamp: this._endTime,
                op: this.op,
                parentSpanId: this._parentSpanId,
                sampled: this._sampled,
                spanId: this._spanId,
                startTimestamp: this._startTime,
                status: this._status,
                tags: this.tags,
                traceId: this._traceId
            })
        }
        updateWithContext(A) {
            return this.data = A.data || {}, this._name = A.name || A.description, this._endTime = A.endTimestamp, this.op = A.op, this._parentSpanId = A.parentSpanId, this._sampled = A.sampled, this._spanId = A.spanId || this._spanId, this._startTime = A.startTimestamp || this._startTime, this._status = A.status, this.tags = A.tags || {}, this._traceId = A.traceId || this._traceId, this
        }
        getTraceContext() {
            return O5A.spanToTraceContext(this)
        }
        getSpanJSON() {
            return Te.dropUndefinedKeys({
                data: this._getData(),
                description: this._name,
                op: this._attributes[Jh.SEMANTIC_ATTRIBUTE_SENTRY_OP],
                parent_span_id: this._parentSpanId,
                span_id: this._spanId,
                start_timestamp: this._startTime,
                status: this._status,
                tags: Object.keys(this.tags).length > 0 ? this.tags : void 0,
                timestamp: this._endTime,
                trace_id: this._traceId,
                origin: this._attributes[Jh.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN],
                _metrics_summary: WK4.getMetricSummaryJsonForSpan(this),
                profile_id: this._attributes[Jh.SEMANTIC_ATTRIBUTE_PROFILE_ID],
                exclusive_time: this._exclusiveTime,
                measurements: Object.keys(this._measurements).length > 0 ? this._measurements : void 0
            })
        }
        isRecording() {
            return !this._endTime && !!this._sampled
        }
        toJSON() {
            return this.getSpanJSON()
        }
        _getData() {
            let {
                data: A,
                _attributes: Q
            } = this, B = Object.keys(A).length > 0, G = Object.keys(Q).length > 0;
            if (!B && !G) return;
            if (B && G) return {
                ...A,
                ...Q
            };
            return B ? A : Q
        }
    }
    G8Q.Span = AL1;
    G8Q.SpanRecorder = B8Q
});
