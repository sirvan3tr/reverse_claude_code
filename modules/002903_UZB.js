var UZB = U((CZB) => {
    Object.defineProperty(CZB, "__esModule", {
        value: !0
    });
    CZB.LogRecordImpl = void 0;
    var f1A = y9(),
        dsA = O3();
    class zZB {
        hrTime;
        hrTimeObserved;
        spanContext;
        resource;
        instrumentationScope;
        attributes = {};
        _severityText;
        _severityNumber;
        _body;
        _eventName;
        totalAttributesCount = 0;
        _isReadonly = !1;
        _logRecordLimits;
        set severityText(A) {
            if (this._isLogRecordReadonly()) return;
            this._severityText = A
        }
        get severityText() {
            return this._severityText
        }
        set severityNumber(A) {
            if (this._isLogRecordReadonly()) return;
            this._severityNumber = A
        }
        get severityNumber() {
            return this._severityNumber
        }
        set body(A) {
            if (this._isLogRecordReadonly()) return;
            this._body = A
        }
        get body() {
            return this._body
        }
        get eventName() {
            return this._eventName
        }
        set eventName(A) {
            if (this._isLogRecordReadonly()) return;
            this._eventName = A
        }
        get droppedAttributesCount() {
            return this.totalAttributesCount - Object.keys(this.attributes).length
        }
        constructor(A, Q, B) {
            let {
                timestamp: G,
                observedTimestamp: Z,
                eventName: Y,
                severityNumber: J,
                severityText: X,
                body: I,
                attributes: W = {},
                context: K
            } = B, V = Date.now();
            if (this.hrTime = (0, dsA.timeInputToHrTime)(G ?? V), this.hrTimeObserved = (0, dsA.timeInputToHrTime)(Z ?? V), K) {
                let H = f1A.trace.getSpanContext(K);
                if (H && f1A.isSpanContextValid(H)) this.spanContext = H
            }
            this.severityNumber = J, this.severityText = X, this.body = I, this.resource = A.resource, this.instrumentationScope = Q, this._logRecordLimits = A.logRecordLimits, this._eventName = Y, this.setAttributes(W)
        }
        setAttribute(A, Q) {
            if (this._isLogRecordReadonly()) return this;
            if (Q === null) return this;
            if (A.length === 0) return f1A.diag.warn(`Invalid attribute key: ${A}`), this;
            if (!(0, dsA.isAttributeValue)(Q) && !(typeof Q === "object" && !Array.isArray(Q) && Object.keys(Q).length > 0)) return f1A.diag.warn(`Invalid attribute value set for key: ${A}`), this;
            if (this.totalAttributesCount += 1, Object.keys(this.attributes).length >= this._logRecordLimits.attributeCountLimit && !Object.prototype.hasOwnProperty.call(this.attributes, A)) {
                if (this.droppedAttributesCount === 1) f1A.diag.warn("Dropping extra attributes.");
                return this
            }
            if ((0, dsA.isAttributeValue)(Q)) this.attributes[A] = this._truncateToSize(Q);
            else this.attributes[A] = Q;
            return this
        }
        setAttributes(A) {
            for (let [Q, B] of Object.entries(A)) this.setAttribute(Q, B);
            return this
        }
        setBody(A) {
            return this.body = A, this
        }
        setEventName(A) {
            return this.eventName = A, this
        }
        setSeverityNumber(A) {
            return this.severityNumber = A, this
        }
        setSeverityText(A) {
            return this.severityText = A, this
        }
        _makeReadonly() {
            this._isReadonly = !0
        }
        _truncateToSize(A) {
            let Q = this._logRecordLimits.attributeValueLengthLimit;
            if (Q <= 0) return f1A.diag.warn(`Attribute value limit must be positive, got ${Q}`), A;
            if (typeof A === "string") return this._truncateToLimitUtil(A, Q);
            if (Array.isArray(A)) return A.map((B) => typeof B === "string" ? this._truncateToLimitUtil(B, Q) : B);
            return A
        }
        _truncateToLimitUtil(A, Q) {
            if (A.length <= Q) return A;
            return A.substring(0, Q)
        }
        _isLogRecordReadonly() {
            if (this._isReadonly) f1A.diag.warn("Can not execute the operation on emitted log record");
            return this._isReadonly
        }
    }
    CZB.LogRecordImpl = zZB
});
