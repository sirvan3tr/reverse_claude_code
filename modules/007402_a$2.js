var a$2 = U((i$2) => {
    Object.defineProperty(i$2, "__esModule", {
        value: !0
    });
    i$2.ResolvingCall = void 0;
    var bL5 = iG1(),
        H9A = E3(),
        D9A = jVA(),
        c$2 = JD(),
        fL5 = eZ(),
        hL5 = IxA(),
        gL5 = "resolving_call";
    class l$2 {
        constructor(A, Q, B, G, Z) {
            if (this.channel = A, this.method = Q, this.filterStackFactory = G, this.callNumber = Z, this.child = null, this.readPending = !1, this.pendingMessage = null, this.pendingHalfClose = !1, this.ended = !1, this.readFilterPending = !1, this.writeFilterPending = !1, this.pendingChildStatus = null, this.metadata = null, this.listener = null, this.statusWatchers = [], this.deadlineTimer = setTimeout(() => {}, 0), this.filterStack = null, this.deadlineStartTime = null, this.configReceivedTime = null, this.childStartTime = null, this.credentials = bL5.CallCredentials.createEmpty(), this.deadline = B.deadline, this.host = B.host, B.parentCall) {
                if (B.flags & H9A.Propagate.CANCELLATION) B.parentCall.on("cancelled", () => {
                    this.cancelWithStatus(H9A.Status.CANCELLED, "Cancelled by parent call")
                });
                if (B.flags & H9A.Propagate.DEADLINE) this.trace("Propagating deadline from parent: " + B.parentCall.getDeadline()), this.deadline = (0, D9A.minDeadline)(this.deadline, B.parentCall.getDeadline())
            }
            this.trace("Created"), this.runDeadlineTimer()
        }
        trace(A) {
            fL5.trace(H9A.LogVerbosity.DEBUG, gL5, "[" + this.callNumber + "] " + A)
        }
        runDeadlineTimer() {
            clearTimeout(this.deadlineTimer), this.deadlineStartTime = new Date, this.trace("Deadline: " + (0, D9A.deadlineToString)(this.deadline));
            let A = (0, D9A.getRelativeTimeout)(this.deadline);
            if (A !== 1 / 0) {
                this.trace("Deadline will be reached in " + A + "ms");
                let Q = () => {
                    if (!this.deadlineStartTime) {
                        this.cancelWithStatus(H9A.Status.DEADLINE_EXCEEDED, "Deadline exceeded");
                        return
                    }
                    let B = [],
                        G = new Date;
                    if (B.push(`Deadline exceeded after ${(0,D9A.formatDateDifference)(this.deadlineStartTime,G)}`), this.configReceivedTime) {
                        if (this.configReceivedTime > this.deadlineStartTime) B.push(`name resolution: ${(0,D9A.formatDateDifference)(this.deadlineStartTime,this.configReceivedTime)}`);
                        if (this.childStartTime) {
                            if (this.childStartTime > this.configReceivedTime) B.push(`metadata filters: ${(0,D9A.formatDateDifference)(this.configReceivedTime,this.childStartTime)}`)
                        } else B.push("waiting for metadata filters")
                    } else B.push("waiting for name resolution");
                    if (this.child) B.push(...this.child.getDeadlineInfo());
                    this.cancelWithStatus(H9A.Status.DEADLINE_EXCEEDED, B.join(","))
                };
                if (A <= 0) process.nextTick(Q);
                else this.deadlineTimer = setTimeout(Q, A)
            }
        }
        outputStatus(A) {
            if (!this.ended) {
                if (this.ended = !0, !this.filterStack) this.filterStack = this.filterStackFactory.createFilter();
                clearTimeout(this.deadlineTimer);
                let Q = this.filterStack.receiveTrailers(A);
                this.trace("ended with status: code=" + Q.code + ' details="' + Q.details + '"'), this.statusWatchers.forEach((B) => B(Q)), process.nextTick(() => {
                    var B;
                    (B = this.listener) === null || B === void 0 || B.onReceiveStatus(Q)
                })
            }
        }
        sendMessageOnChild(A, Q) {
            if (!this.child) throw Error("sendMessageonChild called with child not populated");
            let B = this.child;
            this.writeFilterPending = !0, this.filterStack.sendMessage(Promise.resolve({
                message: Q,
                flags: A.flags
            })).then((G) => {
                if (this.writeFilterPending = !1, B.sendMessageWithContext(A, G.message), this.pendingHalfClose) B.halfClose()
            }, (G) => {
                this.cancelWithStatus(G.code, G.details)
            })
        }
        getConfig() {
            if (this.ended) return;
            if (!this.metadata || !this.listener) throw Error("getConfig called before start");
            let A = this.channel.getConfig(this.method, this.metadata);
            if (A.type === "NONE") {
                this.channel.queueCallForConfig(this);
                return
            } else if (A.type === "ERROR") {
                if (this.metadata.getOptions().waitForReady) this.channel.queueCallForConfig(this);
                else this.outputStatus(A.error);
                return
            }
            this.configReceivedTime = new Date;
            let Q = A.config;
            if (Q.status !== H9A.Status.OK) {
                let {
                    code: B,
                    details: G
                } = (0, hL5.restrictControlPlaneStatusCode)(Q.status, "Failed to route call to method " + this.method);
                this.outputStatus({
                    code: B,
                    details: G,
                    metadata: new c$2.Metadata
                });
                return
            }
            if (Q.methodConfig.timeout) {
                let B = new Date;
                B.setSeconds(B.getSeconds() + Q.methodConfig.timeout.seconds), B.setMilliseconds(B.getMilliseconds() + Q.methodConfig.timeout.nanos / 1e6), this.deadline = (0, D9A.minDeadline)(this.deadline, B), this.runDeadlineTimer()
            }
            this.filterStackFactory.push(Q.dynamicFilterFactories), this.filterStack = this.filterStackFactory.createFilter(), this.filterStack.sendMetadata(Promise.resolve(this.metadata)).then((B) => {
                if (this.child = this.channel.createRetryingCall(Q, this.method, this.host, this.credentials, this.deadline), this.trace("Created child [" + this.child.getCallNumber() + "]"), this.childStartTime = new Date, this.child.start(B, {
                        onReceiveMetadata: (G) => {
                            this.trace("Received metadata"), this.listener.onReceiveMetadata(this.filterStack.receiveMetadata(G))
                        },
                        onReceiveMessage: (G) => {
                            this.trace("Received message"), this.readFilterPending = !0, this.filterStack.receiveMessage(G).then((Z) => {
                                if (this.trace("Finished filtering received message"), this.readFilterPending = !1, this.listener.onReceiveMessage(Z), this.pendingChildStatus) this.outputStatus(this.pendingChildStatus)
                            }, (Z) => {
                                this.cancelWithStatus(Z.code, Z.details)
                            })
                        },
                        onReceiveStatus: (G) => {
                            if (this.trace("Received status"), this.readFilterPending) this.pendingChildStatus = G;
                            else this.outputStatus(G)
                        }
                    }), this.readPending) this.child.startRead();
                if (this.pendingMessage) this.sendMessageOnChild(this.pendingMessage.context, this.pendingMessage.message);
                else if (this.pendingHalfClose) this.child.halfClose()
            }, (B) => {
                this.outputStatus(B)
            })
        }
        reportResolverError(A) {
            var Q;
            if ((Q = this.metadata) === null || Q === void 0 ? void 0 : Q.getOptions().waitForReady) this.channel.queueCallForConfig(this);
            else this.outputStatus(A)
        }
        cancelWithStatus(A, Q) {
            var B;
            this.trace("cancelWithStatus code: " + A + ' details: "' + Q + '"'), (B = this.child) === null || B === void 0 || B.cancelWithStatus(A, Q), this.outputStatus({
                code: A,
                details: Q,
                metadata: new c$2.Metadata
            })
        }
        getPeer() {
            var A, Q;
            return (Q = (A = this.child) === null || A === void 0 ? void 0 : A.getPeer()) !== null && Q !== void 0 ? Q : this.channel.getTarget()
        }
        start(A, Q) {
            this.trace("start called"), this.metadata = A.clone(), this.listener = Q, this.getConfig()
        }
        sendMessageWithContext(A, Q) {
            if (this.trace("write() called with message of length " + Q.length), this.child) this.sendMessageOnChild(A, Q);
            else this.pendingMessage = {
                context: A,
                message: Q
            }
        }
        startRead() {
            if (this.trace("startRead called"), this.child) this.child.startRead();
            else this.readPending = !0
        }
        halfClose() {
            if (this.trace("halfClose called"), this.child && !this.writeFilterPending) this.child.halfClose();
            else this.pendingHalfClose = !0
        }
        setCredentials(A) {
            this.credentials = A
        }
        addStatusWatcher(A) {
            this.statusWatchers.push(A)
        }
        getCallNumber() {
            return this.callNumber
        }
        getAuthContext() {
            if (this.child) return this.child.getAuthContext();
            else return null
        }
    }
    i$2.ResolvingCall = l$2
});
