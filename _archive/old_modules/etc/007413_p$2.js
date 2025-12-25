var p$2 = U((m$2) => {
    Object.defineProperty(m$2, "__esModule", {
        value: !0
    });
    m$2.LoadBalancingCall = void 0;
    var h$2 = O$(),
        dZ1 = E3(),
        g$2 = jVA(),
        pZ1 = JD(),
        FxA = pm(),
        xL5 = L$(),
        yL5 = eZ(),
        jW0 = IxA(),
        vL5 = LA("http2"),
        kL5 = "load_balancing_call";
    class u$2 {
        constructor(A, Q, B, G, Z, Y, J) {
            var X, I;
            this.channel = A, this.callConfig = Q, this.methodName = B, this.host = G, this.credentials = Z, this.deadline = Y, this.callNumber = J, this.child = null, this.readPending = !1, this.pendingMessage = null, this.pendingHalfClose = !1, this.ended = !1, this.metadata = null, this.listener = null, this.onCallEnded = null, this.childStartTime = null;
            let W = this.methodName.split("/"),
                K = "";
            if (W.length >= 2) K = W[1];
            let V = (I = (X = (0, xL5.splitHostPort)(this.host)) === null || X === void 0 ? void 0 : X.host) !== null && I !== void 0 ? I : "localhost";
            this.serviceUrl = `https://${V}/${K}`, this.startTime = new Date
        }
        getDeadlineInfo() {
            var A, Q;
            let B = [];
            if (this.childStartTime) {
                if (this.childStartTime > this.startTime) {
                    if ((A = this.metadata) === null || A === void 0 ? void 0 : A.getOptions().waitForReady) B.push("wait_for_ready");
                    B.push(`LB pick: ${(0,g$2.formatDateDifference)(this.startTime,this.childStartTime)}`)
                }
                return B.push(...this.child.getDeadlineInfo()), B
            } else {
                if ((Q = this.metadata) === null || Q === void 0 ? void 0 : Q.getOptions().waitForReady) B.push("wait_for_ready");
                B.push("Waiting for LB pick")
            }
            return B
        }
        trace(A) {
            yL5.trace(dZ1.LogVerbosity.DEBUG, kL5, "[" + this.callNumber + "] " + A)
        }
        outputStatus(A, Q) {
            var B, G;
            if (!this.ended) {
                this.ended = !0, this.trace("ended with status: code=" + A.code + ' details="' + A.details + '" start time=' + this.startTime.toISOString());
                let Z = Object.assign(Object.assign({}, A), {
                    progress: Q
                });
                (B = this.listener) === null || B === void 0 || B.onReceiveStatus(Z), (G = this.onCallEnded) === null || G === void 0 || G.call(this, Z.code, Z.details, Z.metadata)
            }
        }
        doPick() {
            var A, Q;
            if (this.ended) return;
            if (!this.metadata) throw Error("doPick called before start");
            this.trace("Pick called");
            let B = this.metadata.clone(),
                G = this.channel.doPick(B, this.callConfig.pickInformation),
                Z = G.subchannel ? "(" + G.subchannel.getChannelzRef().id + ") " + G.subchannel.getAddress() : "" + G.subchannel;
            switch (this.trace("Pick result: " + FxA.PickResultType[G.pickResultType] + " subchannel: " + Z + " status: " + ((A = G.status) === null || A === void 0 ? void 0 : A.code) + " " + ((Q = G.status) === null || Q === void 0 ? void 0 : Q.details)), G.pickResultType) {
                case FxA.PickResultType.COMPLETE:
                    this.credentials.compose(G.subchannel.getCallCredentials()).generateMetadata({
                        method_name: this.methodName,
                        service_url: this.serviceUrl
                    }).then((I) => {
                        var W;
                        if (this.ended) {
                            this.trace("Credentials metadata generation finished after call ended");
                            return
                        }
                        if (B.merge(I), B.get("authorization").length > 1) this.outputStatus({
                            code: dZ1.Status.INTERNAL,
                            details: '"authorization" metadata cannot have multiple values',
                            metadata: new pZ1.Metadata
                        }, "PROCESSED");
                        if (G.subchannel.getConnectivityState() !== h$2.ConnectivityState.READY) {
                            this.trace("Picked subchannel " + Z + " has state " + h$2.ConnectivityState[G.subchannel.getConnectivityState()] + " after getting credentials metadata. Retrying pick"), this.doPick();
                            return
                        }
                        if (this.deadline !== 1 / 0) B.set("grpc-timeout", (0, g$2.getDeadlineTimeoutString)(this.deadline));
                        try {
                            this.child = G.subchannel.getRealSubchannel().createCall(B, this.host, this.methodName, {
                                onReceiveMetadata: (K) => {
                                    this.trace("Received metadata"), this.listener.onReceiveMetadata(K)
                                },
                                onReceiveMessage: (K) => {
                                    this.trace("Received message"), this.listener.onReceiveMessage(K)
                                },
                                onReceiveStatus: (K) => {
                                    if (this.trace("Received status"), K.rstCode === vL5.constants.NGHTTP2_REFUSED_STREAM) this.outputStatus(K, "REFUSED");
                                    else this.outputStatus(K, "PROCESSED")
                                }
                            }), this.childStartTime = new Date
                        } catch (K) {
                            this.trace("Failed to start call on picked subchannel " + Z + " with error " + K.message), this.outputStatus({
                                code: dZ1.Status.INTERNAL,
                                details: "Failed to start HTTP/2 stream with error " + K.message,
                                metadata: new pZ1.Metadata
                            }, "NOT_STARTED");
                            return
                        }
                        if ((W = G.onCallStarted) === null || W === void 0 || W.call(G), this.onCallEnded = G.onCallEnded, this.trace("Created child call [" + this.child.getCallNumber() + "]"), this.readPending) this.child.startRead();
                        if (this.pendingMessage) this.child.sendMessageWithContext(this.pendingMessage.context, this.pendingMessage.message);
                        if (this.pendingHalfClose) this.child.halfClose()
                    }, (I) => {
                        let {
                            code: W,
                            details: K
                        } = (0, jW0.restrictControlPlaneStatusCode)(typeof I.code === "number" ? I.code : dZ1.Status.UNKNOWN, `Getting metadata from plugin failed with error: ${I.message}`);
                        this.outputStatus({
                            code: W,
                            details: K,
                            metadata: new pZ1.Metadata
                        }, "PROCESSED")
                    });
                    break;
                case FxA.PickResultType.DROP:
                    let {
                        code: J, details: X
                    } = (0, jW0.restrictControlPlaneStatusCode)(G.status.code, G.status.details);
                    setImmediate(() => {
                        this.outputStatus({
                            code: J,
                            details: X,
                            metadata: G.status.metadata
                        }, "DROP")
                    });
                    break;
                case FxA.PickResultType.TRANSIENT_FAILURE:
                    if (this.metadata.getOptions().waitForReady) this.channel.queueCallForPick(this);
                    else {
                        let {
                            code: I,
                            details: W
                        } = (0, jW0.restrictControlPlaneStatusCode)(G.status.code, G.status.details);
                        setImmediate(() => {
                            this.outputStatus({
                                code: I,
                                details: W,
                                metadata: G.status.metadata
                            }, "PROCESSED")
                        })
                    }
                    break;
                case FxA.PickResultType.QUEUE:
                    this.channel.queueCallForPick(this)
            }
        }
        cancelWithStatus(A, Q) {
            var B;
            this.trace("cancelWithStatus code: " + A + ' details: "' + Q + '"'), (B = this.child) === null || B === void 0 || B.cancelWithStatus(A, Q), this.outputStatus({
                code: A,
                details: Q,
                metadata: new pZ1.Metadata
            }, "PROCESSED")
        }
        getPeer() {
            var A, Q;
            return (Q = (A = this.child) === null || A === void 0 ? void 0 : A.getPeer()) !== null && Q !== void 0 ? Q : this.channel.getTarget()
        }
        start(A, Q) {
            this.trace("start called"), this.listener = Q, this.metadata = A, this.doPick()
        }
        sendMessageWithContext(A, Q) {
            if (this.trace("write() called with message of length " + Q.length), this.child) this.child.sendMessageWithContext(A, Q);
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
            if (this.trace("halfClose called"), this.child) this.child.halfClose();
            else this.pendingHalfClose = !0
        }
        setCredentials(A) {
            throw Error("Method not implemented.")
        }
        getCallNumber() {
            return this.callNumber
        }
        getAuthContext() {
            if (this.child) return this.child.getAuthContext();
            else return null
        }
    }
    m$2.LoadBalancingCall = u$2
});
