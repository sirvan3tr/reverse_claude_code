var AU2 = U((t$2) => {
    Object.defineProperty(t$2, "__esModule", {
        value: !0
    });
    t$2.RetryingCall = t$2.MessageBufferTracker = t$2.RetryThrottler = void 0;
    var cZ1 = E3(),
        uL5 = jVA(),
        mL5 = JD(),
        dL5 = eZ(),
        pL5 = "retrying_call";
    class o$2 {
        constructor(A, Q, B) {
            if (this.maxTokens = A, this.tokenRatio = Q, B) this.tokens = B.tokens * (A / B.maxTokens);
            else this.tokens = A
        }
        addCallSucceeded() {
            this.tokens = Math.min(this.tokens + this.tokenRatio, this.maxTokens)
        }
        addCallFailed() {
            this.tokens = Math.max(this.tokens - 1, 0)
        }
        canRetryCall() {
            return this.tokens > this.maxTokens / 2
        }
    }
    t$2.RetryThrottler = o$2;
    class r$2 {
        constructor(A, Q) {
            this.totalLimit = A, this.limitPerCall = Q, this.totalAllocated = 0, this.allocatedPerCall = new Map
        }
        allocate(A, Q) {
            var B;
            let G = (B = this.allocatedPerCall.get(Q)) !== null && B !== void 0 ? B : 0;
            if (this.limitPerCall - G < A || this.totalLimit - this.totalAllocated < A) return !1;
            return this.allocatedPerCall.set(Q, G + A), this.totalAllocated += A, !0
        }
        free(A, Q) {
            var B;
            if (this.totalAllocated < A) throw Error(`Invalid buffer allocation state: call ${Q} freed ${A} > total allocated ${this.totalAllocated}`);
            this.totalAllocated -= A;
            let G = (B = this.allocatedPerCall.get(Q)) !== null && B !== void 0 ? B : 0;
            if (G < A) throw Error(`Invalid buffer allocation state: call ${Q} freed ${A} > allocated for call ${G}`);
            this.allocatedPerCall.set(Q, G - A)
        }
        freeAll(A) {
            var Q;
            let B = (Q = this.allocatedPerCall.get(A)) !== null && Q !== void 0 ? Q : 0;
            if (this.totalAllocated < B) throw Error(`Invalid buffer allocation state: call ${A} allocated ${B} > total allocated ${this.totalAllocated}`);
            this.totalAllocated -= B, this.allocatedPerCall.delete(A)
        }
    }
    t$2.MessageBufferTracker = r$2;
    var TW0 = "grpc-previous-rpc-attempts",
        cL5 = 5;
    class s$2 {
        constructor(A, Q, B, G, Z, Y, J, X, I) {
            var W;
            this.channel = A, this.callConfig = Q, this.methodName = B, this.host = G, this.credentials = Z, this.deadline = Y, this.callNumber = J, this.bufferTracker = X, this.retryThrottler = I, this.listener = null, this.initialMetadata = null, this.underlyingCalls = [], this.writeBuffer = [], this.writeBufferOffset = 0, this.readStarted = !1, this.transparentRetryUsed = !1, this.attempts = 0, this.hedgingTimer = null, this.committedCallIndex = null, this.initialRetryBackoffSec = 0, this.nextRetryBackoffSec = 0;
            let K = (W = A.getOptions()["grpc-node.retry_max_attempts_limit"]) !== null && W !== void 0 ? W : cL5;
            if (A.getOptions()["grpc.enable_retries"] === 0) this.state = "NO_RETRY", this.maxAttempts = 1;
            else if (Q.methodConfig.retryPolicy) {
                this.state = "RETRY";
                let V = Q.methodConfig.retryPolicy;
                this.nextRetryBackoffSec = this.initialRetryBackoffSec = Number(V.initialBackoff.substring(0, V.initialBackoff.length - 1)), this.maxAttempts = Math.min(V.maxAttempts, K)
            } else if (Q.methodConfig.hedgingPolicy) this.state = "HEDGING", this.maxAttempts = Math.min(Q.methodConfig.hedgingPolicy.maxAttempts, K);
            else this.state = "TRANSPARENT_ONLY", this.maxAttempts = 1;
            this.startTime = new Date
        }
        getDeadlineInfo() {
            if (this.underlyingCalls.length === 0) return [];
            let A = [],
                Q = this.underlyingCalls[this.underlyingCalls.length - 1];
            if (this.underlyingCalls.length > 1) A.push(`previous attempts: ${this.underlyingCalls.length-1}`);
            if (Q.startTime > this.startTime) A.push(`time to current attempt start: ${(0,uL5.formatDateDifference)(this.startTime,Q.startTime)}`);
            return A.push(...Q.call.getDeadlineInfo()), A
        }
        getCallNumber() {
            return this.callNumber
        }
        trace(A) {
            dL5.trace(cZ1.LogVerbosity.DEBUG, pL5, "[" + this.callNumber + "] " + A)
        }
        reportStatus(A) {
            this.trace("ended with status: code=" + A.code + ' details="' + A.details + '" start time=' + this.startTime.toISOString()), this.bufferTracker.freeAll(this.callNumber), this.writeBufferOffset = this.writeBufferOffset + this.writeBuffer.length, this.writeBuffer = [], process.nextTick(() => {
                var Q;
                (Q = this.listener) === null || Q === void 0 || Q.onReceiveStatus({
                    code: A.code,
                    details: A.details,
                    metadata: A.metadata
                })
            })
        }
        cancelWithStatus(A, Q) {
            this.trace("cancelWithStatus code: " + A + ' details: "' + Q + '"'), this.reportStatus({
                code: A,
                details: Q,
                metadata: new mL5.Metadata
            });
            for (let {
                    call: B
                }
                of this.underlyingCalls) B.cancelWithStatus(A, Q)
        }
        getPeer() {
            if (this.committedCallIndex !== null) return this.underlyingCalls[this.committedCallIndex].call.getPeer();
            else return "unknown"
        }
        getBufferEntry(A) {
            var Q;
            return (Q = this.writeBuffer[A - this.writeBufferOffset]) !== null && Q !== void 0 ? Q : {
                entryType: "FREED",
                allocated: !1
            }
        }
        getNextBufferIndex() {
            return this.writeBufferOffset + this.writeBuffer.length
        }
        clearSentMessages() {
            if (this.state !== "COMMITTED") return;
            let A;
            if (this.underlyingCalls[this.committedCallIndex].state === "COMPLETED") A = this.getNextBufferIndex();
            else A = this.underlyingCalls[this.committedCallIndex].nextMessageToSend;
            for (let Q = this.writeBufferOffset; Q < A; Q++) {
                let B = this.getBufferEntry(Q);
                if (B.allocated) this.bufferTracker.free(B.message.message.length, this.callNumber)
            }
            this.writeBuffer = this.writeBuffer.slice(A - this.writeBufferOffset), this.writeBufferOffset = A
        }
        commitCall(A) {
            var Q, B;
            if (this.state === "COMMITTED") return;
            this.trace("Committing call [" + this.underlyingCalls[A].call.getCallNumber() + "] at index " + A), this.state = "COMMITTED", (B = (Q = this.callConfig).onCommitted) === null || B === void 0 || B.call(Q), this.committedCallIndex = A;
            for (let G = 0; G < this.underlyingCalls.length; G++) {
                if (G === A) continue;
                if (this.underlyingCalls[G].state === "COMPLETED") continue;
                this.underlyingCalls[G].state = "COMPLETED", this.underlyingCalls[G].call.cancelWithStatus(cZ1.Status.CANCELLED, "Discarded in favor of other hedged attempt")
            }
            this.clearSentMessages()
        }
        commitCallWithMostMessages() {
            if (this.state === "COMMITTED") return;
            let A = -1,
                Q = -1;
            for (let [B, G] of this.underlyingCalls.entries())
                if (G.state === "ACTIVE" && G.nextMessageToSend > A) A = G.nextMessageToSend, Q = B;
            if (Q === -1) this.state = "TRANSPARENT_ONLY";
            else this.commitCall(Q)
        }
        isStatusCodeInList(A, Q) {
            return A.some((B) => {
                var G;
                return B === Q || B.toString().toLowerCase() === ((G = cZ1.Status[Q]) === null || G === void 0 ? void 0 : G.toLowerCase())
            })
        }
        getNextRetryJitter() {
            return Math.random() * 0.3999999999999999 + 0.8
        }
        getNextRetryBackoffMs() {
            var A;
            let Q = (A = this.callConfig) === null || A === void 0 ? void 0 : A.methodConfig.retryPolicy;
            if (!Q) return 0;
            let G = this.getNextRetryJitter() * this.nextRetryBackoffSec * 1000,
                Z = Number(Q.maxBackoff.substring(0, Q.maxBackoff.length - 1));
            return this.nextRetryBackoffSec = Math.min(this.nextRetryBackoffSec * Q.backoffMultiplier, Z), G
        }
        maybeRetryCall(A, Q) {
            if (this.state !== "RETRY") {
                Q(!1);
                return
            }
            if (this.attempts >= this.maxAttempts) {
                Q(!1);
                return
            }
            let B;
            if (A === null) B = this.getNextRetryBackoffMs();
            else if (A < 0) {
                this.state = "TRANSPARENT_ONLY", Q(!1);
                return
            } else B = A, this.nextRetryBackoffSec = this.initialRetryBackoffSec;
            setTimeout(() => {
                var G, Z;
                if (this.state !== "RETRY") {
                    Q(!1);
                    return
                }
                if ((Z = (G = this.retryThrottler) === null || G === void 0 ? void 0 : G.canRetryCall()) !== null && Z !== void 0 ? Z : !0) Q(!0), this.attempts += 1, this.startNewAttempt();
                else this.trace("Retry attempt denied by throttling policy"), Q(!1)
            }, B)
        }
        countActiveCalls() {
            let A = 0;
            for (let Q of this.underlyingCalls)
                if ((Q === null || Q === void 0 ? void 0 : Q.state) === "ACTIVE") A += 1;
            return A
        }
        handleProcessedStatus(A, Q, B) {
            var G, Z, Y;
            switch (this.state) {
                case "COMMITTED":
                case "NO_RETRY":
                case "TRANSPARENT_ONLY":
                    this.commitCall(Q), this.reportStatus(A);
                    break;
                case "HEDGING":
                    if (this.isStatusCodeInList((G = this.callConfig.methodConfig.hedgingPolicy.nonFatalStatusCodes) !== null && G !== void 0 ? G : [], A.code)) {
                        (Z = this.retryThrottler) === null || Z === void 0 || Z.addCallFailed();
                        let J;
                        if (B === null) J = 0;
                        else if (B < 0) {
                            this.state = "TRANSPARENT_ONLY", this.commitCall(Q), this.reportStatus(A);
                            return
                        } else J = B;
                        setTimeout(() => {
                            if (this.maybeStartHedgingAttempt(), this.countActiveCalls() === 0) this.commitCall(Q), this.reportStatus(A)
                        }, J)
                    } else this.commitCall(Q), this.reportStatus(A);
                    break;
                case "RETRY":
                    if (this.isStatusCodeInList(this.callConfig.methodConfig.retryPolicy.retryableStatusCodes, A.code))(Y = this.retryThrottler) === null || Y === void 0 || Y.addCallFailed(), this.maybeRetryCall(B, (J) => {
                        if (!J) this.commitCall(Q), this.reportStatus(A)
                    });
                    else this.commitCall(Q), this.reportStatus(A);
                    break
            }
        }
        getPushback(A) {
            let Q = A.get("grpc-retry-pushback-ms");
            if (Q.length === 0) return null;
            try {
                return parseInt(Q[0])
            } catch (B) {
                return -1
            }
        }
        handleChildStatus(A, Q) {
            var B;
            if (this.underlyingCalls[Q].state === "COMPLETED") return;
            if (this.trace("state=" + this.state + " handling status with progress " + A.progress + " from child [" + this.underlyingCalls[Q].call.getCallNumber() + "] in state " + this.underlyingCalls[Q].state), this.underlyingCalls[Q].state = "COMPLETED", A.code === cZ1.Status.OK) {
                (B = this.retryThrottler) === null || B === void 0 || B.addCallSucceeded(), this.commitCall(Q), this.reportStatus(A);
                return
            }
            if (this.state === "NO_RETRY") {
                this.commitCall(Q), this.reportStatus(A);
                return
            }
            if (this.state === "COMMITTED") {
                this.reportStatus(A);
                return
            }
            let G = this.getPushback(A.metadata);
            switch (A.progress) {
                case "NOT_STARTED":
                    this.startNewAttempt();
                    break;
                case "REFUSED":
                    if (this.transparentRetryUsed) this.handleProcessedStatus(A, Q, G);
                    else this.transparentRetryUsed = !0, this.startNewAttempt();
                    break;
                case "DROP":
                    this.commitCall(Q), this.reportStatus(A);
                    break;
                case "PROCESSED":
                    this.handleProcessedStatus(A, Q, G);
                    break
            }
        }
        maybeStartHedgingAttempt() {
            if (this.state !== "HEDGING") return;
            if (!this.callConfig.methodConfig.hedgingPolicy) return;
            if (this.attempts >= this.maxAttempts) return;
            this.attempts += 1, this.startNewAttempt(), this.maybeStartHedgingTimer()
        }
        maybeStartHedgingTimer() {
            var A, Q, B;
            if (this.hedgingTimer) clearTimeout(this.hedgingTimer);
            if (this.state !== "HEDGING") return;
            if (!this.callConfig.methodConfig.hedgingPolicy) return;
            let G = this.callConfig.methodConfig.hedgingPolicy;
            if (this.attempts >= this.maxAttempts) return;
            let Z = (A = G.hedgingDelay) !== null && A !== void 0 ? A : "0s",
                Y = Number(Z.substring(0, Z.length - 1));
            this.hedgingTimer = setTimeout(() => {
                this.maybeStartHedgingAttempt()
            }, Y * 1000), (B = (Q = this.hedgingTimer).unref) === null || B === void 0 || B.call(Q)
        }
        startNewAttempt() {
            let A = this.channel.createLoadBalancingCall(this.callConfig, this.methodName, this.host, this.credentials, this.deadline);
            this.trace("Created child call [" + A.getCallNumber() + "] for attempt " + this.attempts);
            let Q = this.underlyingCalls.length;
            this.underlyingCalls.push({
                state: "ACTIVE",
                call: A,
                nextMessageToSend: 0,
                startTime: new Date
            });
            let B = this.attempts - 1,
                G = this.initialMetadata.clone();
            if (B > 0) G.set(TW0, `${B}`);
            let Z = !1;
            if (A.start(G, {
                    onReceiveMetadata: (Y) => {
                        if (this.trace("Received metadata from child [" + A.getCallNumber() + "]"), this.commitCall(Q), Z = !0, B > 0) Y.set(TW0, `${B}`);
                        if (this.underlyingCalls[Q].state === "ACTIVE") this.listener.onReceiveMetadata(Y)
                    },
                    onReceiveMessage: (Y) => {
                        if (this.trace("Received message from child [" + A.getCallNumber() + "]"), this.commitCall(Q), this.underlyingCalls[Q].state === "ACTIVE") this.listener.onReceiveMessage(Y)
                    },
                    onReceiveStatus: (Y) => {
                        if (this.trace("Received status from child [" + A.getCallNumber() + "]"), !Z && B > 0) Y.metadata.set(TW0, `${B}`);
                        this.handleChildStatus(Y, Q)
                    }
                }), this.sendNextChildMessage(Q), this.readStarted) A.startRead()
        }
        start(A, Q) {
            this.trace("start called"), this.listener = Q, this.initialMetadata = A, this.attempts += 1, this.startNewAttempt(), this.maybeStartHedgingTimer()
        }
        handleChildWriteCompleted(A) {
            var Q, B;
            let G = this.underlyingCalls[A],
                Z = G.nextMessageToSend;
            (B = (Q = this.getBufferEntry(Z)).callback) === null || B === void 0 || B.call(Q), this.clearSentMessages(), G.nextMessageToSend += 1, this.sendNextChildMessage(A)
        }
        sendNextChildMessage(A) {
            let Q = this.underlyingCalls[A];
            if (Q.state === "COMPLETED") return;
            if (this.getBufferEntry(Q.nextMessageToSend)) {
                let B = this.getBufferEntry(Q.nextMessageToSend);
                switch (B.entryType) {
                    case "MESSAGE":
                        Q.call.sendMessageWithContext({
                            callback: (G) => {
                                this.handleChildWriteCompleted(A)
                            }
                        }, B.message.message);
                        break;
                    case "HALF_CLOSE":
                        Q.nextMessageToSend += 1, Q.call.halfClose();
                        break;
                    case "FREED":
                        break
                }
            }
        }
        sendMessageWithContext(A, Q) {
            var B;
            this.trace("write() called with message of length " + Q.length);
            let G = {
                    message: Q,
                    flags: A.flags
                },
                Z = this.getNextBufferIndex(),
                Y = {
                    entryType: "MESSAGE",
                    message: G,
                    allocated: this.bufferTracker.allocate(Q.length, this.callNumber)
                };
            if (this.writeBuffer.push(Y), Y.allocated) {
                (B = A.callback) === null || B === void 0 || B.call(A);
                for (let [J, X] of this.underlyingCalls.entries())
                    if (X.state === "ACTIVE" && X.nextMessageToSend === Z) X.call.sendMessageWithContext({
                        callback: (I) => {
                            this.handleChildWriteCompleted(J)
                        }
                    }, Q)
            } else {
                if (this.commitCallWithMostMessages(), this.committedCallIndex === null) return;
                let J = this.underlyingCalls[this.committedCallIndex];
                if (Y.callback = A.callback, J.state === "ACTIVE" && J.nextMessageToSend === Z) J.call.sendMessageWithContext({
                    callback: (X) => {
                        this.handleChildWriteCompleted(this.committedCallIndex)
                    }
                }, Q)
            }
        }
        startRead() {
            this.trace("startRead called"), this.readStarted = !0;
            for (let A of this.underlyingCalls)
                if ((A === null || A === void 0 ? void 0 : A.state) === "ACTIVE") A.call.startRead()
        }
        halfClose() {
            this.trace("halfClose called");
            let A = this.getNextBufferIndex();
            this.writeBuffer.push({
                entryType: "HALF_CLOSE",
                allocated: !1
            });
            for (let Q of this.underlyingCalls)
                if ((Q === null || Q === void 0 ? void 0 : Q.state) === "ACTIVE" && Q.nextMessageToSend === A) Q.nextMessageToSend += 1, Q.call.halfClose()
        }
        setCredentials(A) {
            throw Error("Method not implemented.")
        }
        getMethod() {
            return this.methodName
        }
        getHost() {
            return this.host
        }
        getAuthContext() {
            if (this.committedCallIndex !== null) return this.underlyingCalls[this.committedCallIndex].call.getAuthContext();
            else return null
        }
    }
    t$2.RetryingCall = s$2
});
