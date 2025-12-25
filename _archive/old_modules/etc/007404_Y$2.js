var Y$2 = U((G$2) => {
    Object.defineProperty(G$2, "__esModule", {
        value: !0
    });
    G$2.SingleSubchannelChannel = void 0;
    var UN5 = yZ1(),
        WxA = eo(),
        wN5 = FW0(),
        qN5 = O$(),
        KxA = E3(),
        NN5 = IxA(),
        LN5 = jVA(),
        ON5 = kZ1(),
        CW0 = JD(),
        MN5 = mP(),
        bZ1 = L$();
    class Q$2 {
        constructor(A, Q, B, G, Z) {
            var Y, J;
            this.subchannel = A, this.method = Q, this.options = G, this.callNumber = Z, this.childCall = null, this.pendingMessage = null, this.readPending = !1, this.halfClosePending = !1, this.pendingStatus = null, this.readFilterPending = !1, this.writeFilterPending = !1;
            let X = this.method.split("/"),
                I = "";
            if (X.length >= 2) I = X[1];
            let W = (J = (Y = (0, bZ1.splitHostPort)(this.options.host)) === null || Y === void 0 ? void 0 : Y.host) !== null && J !== void 0 ? J : "localhost";
            this.serviceUrl = `https://${W}/${I}`;
            let K = (0, LN5.getRelativeTimeout)(G.deadline);
            if (K !== 1 / 0)
                if (K <= 0) this.cancelWithStatus(KxA.Status.DEADLINE_EXCEEDED, "Deadline exceeded");
                else setTimeout(() => {
                    this.cancelWithStatus(KxA.Status.DEADLINE_EXCEEDED, "Deadline exceeded")
                }, K);
            this.filterStack = B.createFilter()
        }
        cancelWithStatus(A, Q) {
            if (this.childCall) this.childCall.cancelWithStatus(A, Q);
            else this.pendingStatus = {
                code: A,
                details: Q,
                metadata: new CW0.Metadata
            }
        }
        getPeer() {
            var A, Q;
            return (Q = (A = this.childCall) === null || A === void 0 ? void 0 : A.getPeer()) !== null && Q !== void 0 ? Q : this.subchannel.getAddress()
        }
        async start(A, Q) {
            if (this.pendingStatus) {
                Q.onReceiveStatus(this.pendingStatus);
                return
            }
            if (this.subchannel.getConnectivityState() !== qN5.ConnectivityState.READY) {
                Q.onReceiveStatus({
                    code: KxA.Status.UNAVAILABLE,
                    details: "Subchannel not ready",
                    metadata: new CW0.Metadata
                });
                return
            }
            let B = await this.filterStack.sendMetadata(Promise.resolve(A)),
                G;
            try {
                G = await this.subchannel.getCallCredentials().generateMetadata({
                    method_name: this.method,
                    service_url: this.serviceUrl
                })
            } catch (Y) {
                let J = Y,
                    {
                        code: X,
                        details: I
                    } = (0, NN5.restrictControlPlaneStatusCode)(typeof J.code === "number" ? J.code : KxA.Status.UNKNOWN, `Getting metadata from plugin failed with error: ${J.message}`);
                Q.onReceiveStatus({
                    code: X,
                    details: I,
                    metadata: new CW0.Metadata
                });
                return
            }
            G.merge(B);
            let Z = {
                onReceiveMetadata: async (Y) => {
                    Q.onReceiveMetadata(await this.filterStack.receiveMetadata(Y))
                },
                onReceiveMessage: async (Y) => {
                    this.readFilterPending = !0;
                    let J = await this.filterStack.receiveMessage(Y);
                    if (this.readFilterPending = !1, Q.onReceiveMessage(J), this.pendingStatus) Q.onReceiveStatus(this.pendingStatus)
                },
                onReceiveStatus: async (Y) => {
                    let J = await this.filterStack.receiveTrailers(Y);
                    if (this.readFilterPending) this.pendingStatus = J;
                    else Q.onReceiveStatus(J)
                }
            };
            if (this.childCall = this.subchannel.createCall(G, this.options.host, this.method, Z), this.readPending) this.childCall.startRead();
            if (this.pendingMessage) this.childCall.sendMessageWithContext(this.pendingMessage.context, this.pendingMessage.message);
            if (this.halfClosePending && !this.writeFilterPending) this.childCall.halfClose()
        }
        async sendMessageWithContext(A, Q) {
            this.writeFilterPending = !0;
            let B = await this.filterStack.sendMessage(Promise.resolve({
                message: Q,
                flags: A.flags
            }));
            if (this.writeFilterPending = !1, this.childCall) {
                if (this.childCall.sendMessageWithContext(A, B.message), this.halfClosePending) this.childCall.halfClose()
            } else this.pendingMessage = {
                context: A,
                message: B.message
            }
        }
        startRead() {
            if (this.childCall) this.childCall.startRead();
            else this.readPending = !0
        }
        halfClose() {
            if (this.childCall && !this.writeFilterPending) this.childCall.halfClose();
            else this.halfClosePending = !0
        }
        getCallNumber() {
            return this.callNumber
        }
        setCredentials(A) {
            throw Error("Method not implemented.")
        }
        getAuthContext() {
            if (this.childCall) return this.childCall.getAuthContext();
            else return null
        }
    }
    class B$2 {
        constructor(A, Q, B) {
            if (this.subchannel = A, this.target = Q, this.channelzEnabled = !1, this.channelzTrace = new WxA.ChannelzTrace, this.callTracker = new WxA.ChannelzCallTracker, this.childrenTracker = new WxA.ChannelzChildrenTracker, this.channelzEnabled = B["grpc.enable_channelz"] !== 0, this.channelzRef = (0, WxA.registerChannelzChannel)((0, bZ1.uriToString)(Q), () => ({
                    target: `${(0,bZ1.uriToString)(Q)} (${A.getAddress()})`,
                    state: this.subchannel.getConnectivityState(),
                    trace: this.channelzTrace,
                    callTracker: this.callTracker,
                    children: this.childrenTracker.getChildLists()
                }), this.channelzEnabled), this.channelzEnabled) this.childrenTracker.refChild(A.getChannelzRef());
            this.filterStackFactory = new ON5.FilterStackFactory([new wN5.CompressionFilterFactory(this, B)])
        }
        close() {
            if (this.channelzEnabled) this.childrenTracker.unrefChild(this.subchannel.getChannelzRef());
            (0, WxA.unregisterChannelzRef)(this.channelzRef)
        }
        getTarget() {
            return (0, bZ1.uriToString)(this.target)
        }
        getConnectivityState(A) {
            throw Error("Method not implemented.")
        }
        watchConnectivityState(A, Q, B) {
            throw Error("Method not implemented.")
        }
        getChannelzRef() {
            return this.channelzRef
        }
        createCall(A, Q) {
            let B = {
                deadline: Q,
                host: (0, MN5.getDefaultAuthority)(this.target),
                flags: KxA.Propagate.DEFAULTS,
                parentCall: null
            };
            return new Q$2(this.subchannel, A, this.filterStackFactory, B, (0, UN5.getNextCallNumber)())
        }
    }
    G$2.SingleSubchannelChannel = B$2
});
