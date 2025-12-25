var yN2 = U((SN2) => {
    Object.defineProperty(SN2, "__esModule", {
        value: !0
    });
    SN2.SpanImpl = void 0;
    var Q_ = y9(),
        Uz = O3(),
        C9A = S1A(),
        gj5 = TN2();
    class PN2 {
        _spanContext;
        kind;
        parentSpanContext;
        attributes = {};
        links = [];
        events = [];
        startTime;
        resource;
        instrumentationScope;
        _droppedAttributesCount = 0;
        _droppedEventsCount = 0;
        _droppedLinksCount = 0;
        name;
        status = {
            code: Q_.SpanStatusCode.UNSET
        };
        endTime = [0, 0];
        _ended = !1;
        _duration = [-1, -1];
        _spanProcessor;
        _spanLimits;
        _attributeValueLengthLimit;
        _performanceStartTime;
        _performanceOffset;
        _startTimeProvided;
        constructor(A) {
            let Q = Date.now();
            if (this._spanContext = A.spanContext, this._performanceStartTime = Uz.otperformance.now(), this._performanceOffset = Q - (this._performanceStartTime + (0, Uz.getTimeOrigin)()), this._startTimeProvided = A.startTime != null, this._spanLimits = A.spanLimits, this._attributeValueLengthLimit = this._spanLimits.attributeValueLengthLimit || 0, this._spanProcessor = A.spanProcessor, this.name = A.name, this.parentSpanContext = A.parentSpanContext, this.kind = A.kind, this.links = A.links || [], this.startTime = this._getTime(A.startTime ?? Q), this.resource = A.resource, this.instrumentationScope = A.scope, A.attributes != null) this.setAttributes(A.attributes);
            this._spanProcessor.onStart(this, A.context)
        }
        spanContext() {
            return this._spanContext
        }
        setAttribute(A, Q) {
            if (Q == null || this._isSpanEnded()) return this;
            if (A.length === 0) return Q_.diag.warn(`Invalid attribute key: ${A}`), this;
            if (!(0, Uz.isAttributeValue)(Q)) return Q_.diag.warn(`Invalid attribute value set for key: ${A}`), this;
            let {
                attributeCountLimit: B
            } = this._spanLimits;
            if (B !== void 0 && Object.keys(this.attributes).length >= B && !Object.prototype.hasOwnProperty.call(this.attributes, A)) return this._droppedAttributesCount++, this;
            return this.attributes[A] = this._truncateToSize(Q), this
        }
        setAttributes(A) {
            for (let [Q, B] of Object.entries(A)) this.setAttribute(Q, B);
            return this
        }
        addEvent(A, Q, B) {
            if (this._isSpanEnded()) return this;
            let {
                eventCountLimit: G
            } = this._spanLimits;
            if (G === 0) return Q_.diag.warn("No events allowed."), this._droppedEventsCount++, this;
            if (G !== void 0 && this.events.length >= G) {
                if (this._droppedEventsCount === 0) Q_.diag.debug("Dropping extra events.");
                this.events.shift(), this._droppedEventsCount++
            }
            if ((0, Uz.isTimeInput)(Q)) {
                if (!(0, Uz.isTimeInput)(B)) B = Q;
                Q = void 0
            }
            let Z = (0, Uz.sanitizeAttributes)(Q);
            return this.events.push({
                name: A,
                attributes: Z,
                time: this._getTime(B),
                droppedAttributesCount: 0
            }), this
        }
        addLink(A) {
            return this.links.push(A), this
        }
        addLinks(A) {
            return this.links.push(...A), this
        }
        setStatus(A) {
            if (this._isSpanEnded()) return this;
            if (this.status = {
                    ...A
                }, this.status.message != null && typeof A.message !== "string") Q_.diag.warn(`Dropping invalid status.message of type '${typeof A.message}', expected 'string'`), delete this.status.message;
            return this
        }
        updateName(A) {
            if (this._isSpanEnded()) return this;
            return this.name = A, this
        }
        end(A) {
            if (this._isSpanEnded()) {
                Q_.diag.error(`${this.name} ${this._spanContext.traceId}-${this._spanContext.spanId} - You can only call end() on a span once.`);
                return
            }
            if (this._ended = !0, this.endTime = this._getTime(A), this._duration = (0, Uz.hrTimeDuration)(this.startTime, this.endTime), this._duration[0] < 0) Q_.diag.warn("Inconsistent start and end time, startTime > endTime. Setting span duration to 0ms.", this.startTime, this.endTime), this.endTime = this.startTime.slice(), this._duration = [0, 0];
            if (this._droppedEventsCount > 0) Q_.diag.warn(`Dropped ${this._droppedEventsCount} events because eventCountLimit reached`);
            this._spanProcessor.onEnd(this)
        }
        _getTime(A) {
            if (typeof A === "number" && A <= Uz.otperformance.now()) return (0, Uz.hrTime)(A + this._performanceOffset);
            if (typeof A === "number") return (0, Uz.millisToHrTime)(A);
            if (A instanceof Date) return (0, Uz.millisToHrTime)(A.getTime());
            if ((0, Uz.isTimeInputHrTime)(A)) return A;
            if (this._startTimeProvided) return (0, Uz.millisToHrTime)(Date.now());
            let Q = Uz.otperformance.now() - this._performanceStartTime;
            return (0, Uz.addHrTimes)(this.startTime, (0, Uz.millisToHrTime)(Q))
        }
        isRecording() {
            return this._ended === !1
        }
        recordException(A, Q) {
            let B = {};
            if (typeof A === "string") B[C9A.ATTR_EXCEPTION_MESSAGE] = A;
            else if (A) {
                if (A.code) B[C9A.ATTR_EXCEPTION_TYPE] = A.code.toString();
                else if (A.name) B[C9A.ATTR_EXCEPTION_TYPE] = A.name;
                if (A.message) B[C9A.ATTR_EXCEPTION_MESSAGE] = A.message;
                if (A.stack) B[C9A.ATTR_EXCEPTION_STACKTRACE] = A.stack
            }
            if (B[C9A.ATTR_EXCEPTION_TYPE] || B[C9A.ATTR_EXCEPTION_MESSAGE]) this.addEvent(gj5.ExceptionEventName, B, Q);
            else Q_.diag.warn(`Failed to record an exception ${A}`)
        }
        get duration() {
            return this._duration
        }
        get ended() {
            return this._ended
        }
        get droppedAttributesCount() {
            return this._droppedAttributesCount
        }
        get droppedEventsCount() {
            return this._droppedEventsCount
        }
        get droppedLinksCount() {
            return this._droppedLinksCount
        }
        _isSpanEnded() {
            if (this._ended) {
                let A = Error(`Operation attempted on ended Span {traceId: ${this._spanContext.traceId}, spanId: ${this._spanContext.spanId}}`);
                Q_.diag.warn(`Cannot execute the operation on ended Span {traceId: ${this._spanContext.traceId}, spanId: ${this._spanContext.spanId}}`, A)
            }
            return this._ended
        }
        _truncateToLimitUtil(A, Q) {
            if (A.length <= Q) return A;
            return A.substring(0, Q)
        }
        _truncateToSize(A) {
            let Q = this._attributeValueLengthLimit;
            if (Q <= 0) return Q_.diag.warn(`Attribute value limit must be positive, got ${Q}`), A;
            if (typeof A === "string") return this._truncateToLimitUtil(A, Q);
            if (Array.isArray(A)) return A.map((B) => typeof B === "string" ? this._truncateToLimitUtil(B, Q) : B);
            return A
        }
    }
    SN2.SpanImpl = PN2
});
