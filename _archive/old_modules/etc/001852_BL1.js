var BL1 = U((W8Q) => {
    Object.defineProperty(W8Q, "__esModule", {
        value: !0
    });
    var ME = CQ(),
        FU = XK(),
        pdA = DU(),
        CK4 = gdA(),
        $K4 = ddA(),
        cdA = {
            idleTimeout: 1000,
            finalTimeout: 30000,
            heartbeatInterval: 5000
        },
        UK4 = "finishReason",
        R5A = ["heartbeatFailed", "idleTimeout", "documentHidden", "finalTimeout", "externalFinish", "cancelled"];
    class QL1 extends CK4.SpanRecorder {
        constructor(A, Q, B, G) {
            super(G);
            this._pushActivity = A, this._popActivity = Q, this.transactionSpanId = B
        }
        add(A) {
            if (A.spanContext().spanId !== this.transactionSpanId) {
                let Q = A.end;
                if (A.end = (...B) => {
                        return this._popActivity(A.spanContext().spanId), Q.apply(A, B)
                    }, pdA.spanToJSON(A).timestamp === void 0) this._pushActivity(A.spanContext().spanId)
            }
            super.add(A)
        }
    }
    class I8Q extends $K4.Transaction {
        constructor(A, Q, B = cdA.idleTimeout, G = cdA.finalTimeout, Z = cdA.heartbeatInterval, Y = !1, J = !1) {
            super(A, Q);
            if (this._idleHub = Q, this._idleTimeout = B, this._finalTimeout = G, this._heartbeatInterval = Z, this._onScope = Y, this.activities = {}, this._heartbeatCounter = 0, this._finished = !1, this._idleTimeoutCanceledPermanently = !1, this._beforeFinishCallbacks = [], this._finishReason = R5A[4], this._autoFinishAllowed = !J, Y) FU.DEBUG_BUILD && ME.logger.log(`Setting idle transaction on scope. Span ID: ${this.spanContext().spanId}`), Q.getScope().setSpan(this);
            if (!J) this._restartIdleTimeout();
            setTimeout(() => {
                if (!this._finished) this.setStatus("deadline_exceeded"), this._finishReason = R5A[3], this.end()
            }, this._finalTimeout)
        }
        end(A) {
            let Q = pdA.spanTimeInputToSeconds(A);
            if (this._finished = !0, this.activities = {}, this.op === "ui.action.click") this.setAttribute(UK4, this._finishReason);
            if (this.spanRecorder) {
                FU.DEBUG_BUILD && ME.logger.log("[Tracing] finishing IdleTransaction", new Date(Q * 1000).toISOString(), this.op);
                for (let B of this._beforeFinishCallbacks) B(this, Q);
                this.spanRecorder.spans = this.spanRecorder.spans.filter((B) => {
                    if (B.spanContext().spanId === this.spanContext().spanId) return !0;
                    if (!pdA.spanToJSON(B).timestamp) B.setStatus("cancelled"), B.end(Q), FU.DEBUG_BUILD && ME.logger.log("[Tracing] cancelling span since transaction ended early", JSON.stringify(B, void 0, 2));
                    let {
                        start_timestamp: G,
                        timestamp: Z
                    } = pdA.spanToJSON(B), Y = G && G < Q, J = (this._finalTimeout + this._idleTimeout) / 1000, X = Z && G && Z - G < J;
                    if (FU.DEBUG_BUILD) {
                        let I = JSON.stringify(B, void 0, 2);
                        if (!Y) ME.logger.log("[Tracing] discarding Span since it happened after Transaction was finished", I);
                        else if (!X) ME.logger.log("[Tracing] discarding Span since it finished after Transaction final timeout", I)
                    }
                    return Y && X
                }), FU.DEBUG_BUILD && ME.logger.log("[Tracing] flushing IdleTransaction")
            } else FU.DEBUG_BUILD && ME.logger.log("[Tracing] No active IdleTransaction");
            if (this._onScope) {
                let B = this._idleHub.getScope();
                if (B.getTransaction() === this) B.setSpan(void 0)
            }
            return super.end(A)
        }
        registerBeforeFinishCallback(A) {
            this._beforeFinishCallbacks.push(A)
        }
        initSpanRecorder(A) {
            if (!this.spanRecorder) {
                let Q = (G) => {
                        if (this._finished) return;
                        this._pushActivity(G)
                    },
                    B = (G) => {
                        if (this._finished) return;
                        this._popActivity(G)
                    };
                this.spanRecorder = new QL1(Q, B, this.spanContext().spanId, A), FU.DEBUG_BUILD && ME.logger.log("Starting heartbeat"), this._pingHeartbeat()
            }
            this.spanRecorder.add(this)
        }
        cancelIdleTimeout(A, {
            restartOnChildSpanChange: Q
        } = {
            restartOnChildSpanChange: !0
        }) {
            if (this._idleTimeoutCanceledPermanently = Q === !1, this._idleTimeoutID) {
                if (clearTimeout(this._idleTimeoutID), this._idleTimeoutID = void 0, Object.keys(this.activities).length === 0 && this._idleTimeoutCanceledPermanently) this._finishReason = R5A[5], this.end(A)
            }
        }
        setFinishReason(A) {
            this._finishReason = A
        }
        sendAutoFinishSignal() {
            if (!this._autoFinishAllowed) FU.DEBUG_BUILD && ME.logger.log("[Tracing] Received finish signal for idle transaction."), this._restartIdleTimeout(), this._autoFinishAllowed = !0
        }
        _restartIdleTimeout(A) {
            this.cancelIdleTimeout(), this._idleTimeoutID = setTimeout(() => {
                if (!this._finished && Object.keys(this.activities).length === 0) this._finishReason = R5A[1], this.end(A)
            }, this._idleTimeout)
        }
        _pushActivity(A) {
            this.cancelIdleTimeout(void 0, {
                restartOnChildSpanChange: !this._idleTimeoutCanceledPermanently
            }), FU.DEBUG_BUILD && ME.logger.log(`[Tracing] pushActivity: ${A}`), this.activities[A] = !0, FU.DEBUG_BUILD && ME.logger.log("[Tracing] new activities count", Object.keys(this.activities).length)
        }
        _popActivity(A) {
            if (this.activities[A]) FU.DEBUG_BUILD && ME.logger.log(`[Tracing] popActivity ${A}`), delete this.activities[A], FU.DEBUG_BUILD && ME.logger.log("[Tracing] new activities count", Object.keys(this.activities).length);
            if (Object.keys(this.activities).length === 0) {
                let Q = ME.timestampInSeconds();
                if (this._idleTimeoutCanceledPermanently) {
                    if (this._autoFinishAllowed) this._finishReason = R5A[5], this.end(Q)
                } else this._restartIdleTimeout(Q + this._idleTimeout / 1000)
            }
        }
        _beat() {
            if (this._finished) return;
            let A = Object.keys(this.activities).join("");
            if (A === this._prevHeartbeatString) this._heartbeatCounter++;
            else this._heartbeatCounter = 1;
            if (this._prevHeartbeatString = A, this._heartbeatCounter >= 3) {
                if (this._autoFinishAllowed) FU.DEBUG_BUILD && ME.logger.log("[Tracing] Transaction finished because of no change for 3 heart beats"), this.setStatus("deadline_exceeded"), this._finishReason = R5A[0], this.end()
            } else this._pingHeartbeat()
        }
        _pingHeartbeat() {
            FU.DEBUG_BUILD && ME.logger.log(`pinging Heartbeat -> current counter: ${this._heartbeatCounter}`), setTimeout(() => {
                this._beat()
            }, this._heartbeatInterval)
        }
    }
    W8Q.IdleTransaction = I8Q;
    W8Q.IdleTransactionSpanRecorder = QL1;
    W8Q.TRACING_DEFAULTS = cdA
});
