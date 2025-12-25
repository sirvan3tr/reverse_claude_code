var W$2 = U((X$2) => {
    Object.defineProperty(X$2, "__esModule", {
        value: !0
    });
    X$2.Subchannel = void 0;
    var NZ = O$(),
        RN5 = FVA(),
        $W0 = eZ(),
        fZ1 = E3(),
        _N5 = L$(),
        jN5 = lw(),
        Qb = eo(),
        TN5 = Y$2(),
        PN5 = "subchannel",
        SN5 = 2147483647;
    class J$2 {
        constructor(A, Q, B, G, Z) {
            var Y;
            this.channelTarget = A, this.subchannelAddress = Q, this.options = B, this.connector = Z, this.connectivityState = NZ.ConnectivityState.IDLE, this.transport = null, this.continueConnecting = !1, this.stateListeners = new Set, this.refcount = 0, this.channelzEnabled = !0, this.dataProducers = new Map, this.subchannelChannel = null;
            let J = {
                initialDelay: B["grpc.initial_reconnect_backoff_ms"],
                maxDelay: B["grpc.max_reconnect_backoff_ms"]
            };
            if (this.backoffTimeout = new RN5.BackoffTimeout(() => {
                    this.handleBackoffTimer()
                }, J), this.backoffTimeout.unref(), this.subchannelAddressString = (0, jN5.subchannelAddressToString)(Q), this.keepaliveTime = (Y = B["grpc.keepalive_time_ms"]) !== null && Y !== void 0 ? Y : -1, B["grpc.enable_channelz"] === 0) this.channelzEnabled = !1, this.channelzTrace = new Qb.ChannelzTraceStub, this.callTracker = new Qb.ChannelzCallTrackerStub, this.childrenTracker = new Qb.ChannelzChildrenTrackerStub, this.streamTracker = new Qb.ChannelzCallTrackerStub;
            else this.channelzTrace = new Qb.ChannelzTrace, this.callTracker = new Qb.ChannelzCallTracker, this.childrenTracker = new Qb.ChannelzChildrenTracker, this.streamTracker = new Qb.ChannelzCallTracker;
            this.channelzRef = (0, Qb.registerChannelzSubchannel)(this.subchannelAddressString, () => this.getChannelzInfo(), this.channelzEnabled), this.channelzTrace.addTrace("CT_INFO", "Subchannel created"), this.trace("Subchannel constructed with options " + JSON.stringify(B, void 0, 2)), this.secureConnector = G._createSecureConnector(A, B)
        }
        getChannelzInfo() {
            return {
                state: this.connectivityState,
                trace: this.channelzTrace,
                callTracker: this.callTracker,
                children: this.childrenTracker.getChildLists(),
                target: this.subchannelAddressString
            }
        }
        trace(A) {
            $W0.trace(fZ1.LogVerbosity.DEBUG, PN5, "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A)
        }
        refTrace(A) {
            $W0.trace(fZ1.LogVerbosity.DEBUG, "subchannel_refcount", "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A)
        }
        handleBackoffTimer() {
            if (this.continueConnecting) this.transitionToState([NZ.ConnectivityState.TRANSIENT_FAILURE], NZ.ConnectivityState.CONNECTING);
            else this.transitionToState([NZ.ConnectivityState.TRANSIENT_FAILURE], NZ.ConnectivityState.IDLE)
        }
        startBackoff() {
            this.backoffTimeout.runOnce()
        }
        stopBackoff() {
            this.backoffTimeout.stop(), this.backoffTimeout.reset()
        }
        startConnectingInternal() {
            let A = this.options;
            if (A["grpc.keepalive_time_ms"]) {
                let Q = Math.min(this.keepaliveTime, SN5);
                A = Object.assign(Object.assign({}, A), {
                    "grpc.keepalive_time_ms": Q
                })
            }
            this.connector.connect(this.subchannelAddress, this.secureConnector, A).then((Q) => {
                if (this.transitionToState([NZ.ConnectivityState.CONNECTING], NZ.ConnectivityState.READY)) {
                    if (this.transport = Q, this.channelzEnabled) this.childrenTracker.refChild(Q.getChannelzRef());
                    Q.addDisconnectListener((B) => {
                        if (this.transitionToState([NZ.ConnectivityState.READY], NZ.ConnectivityState.IDLE), B && this.keepaliveTime > 0) this.keepaliveTime *= 2, $W0.log(fZ1.LogVerbosity.ERROR, `Connection to ${(0,_N5.uriToString)(this.channelTarget)} at ${this.subchannelAddressString} rejected by server because of excess pings. Increasing ping interval to ${this.keepaliveTime} ms`)
                    })
                } else Q.shutdown()
            }, (Q) => {
                this.transitionToState([NZ.ConnectivityState.CONNECTING], NZ.ConnectivityState.TRANSIENT_FAILURE, `${Q}`)
            })
        }
        transitionToState(A, Q, B) {
            var G, Z;
            if (A.indexOf(this.connectivityState) === -1) return !1;
            if (B) this.trace(NZ.ConnectivityState[this.connectivityState] + " -> " + NZ.ConnectivityState[Q] + ' with error "' + B + '"');
            else this.trace(NZ.ConnectivityState[this.connectivityState] + " -> " + NZ.ConnectivityState[Q]);
            if (this.channelzEnabled) this.channelzTrace.addTrace("CT_INFO", "Connectivity state change to " + NZ.ConnectivityState[Q]);
            let Y = this.connectivityState;
            switch (this.connectivityState = Q, Q) {
                case NZ.ConnectivityState.READY:
                    this.stopBackoff();
                    break;
                case NZ.ConnectivityState.CONNECTING:
                    this.startBackoff(), this.startConnectingInternal(), this.continueConnecting = !1;
                    break;
                case NZ.ConnectivityState.TRANSIENT_FAILURE:
                    if (this.channelzEnabled && this.transport) this.childrenTracker.unrefChild(this.transport.getChannelzRef());
                    if ((G = this.transport) === null || G === void 0 || G.shutdown(), this.transport = null, !this.backoffTimeout.isRunning()) process.nextTick(() => {
                        this.handleBackoffTimer()
                    });
                    break;
                case NZ.ConnectivityState.IDLE:
                    if (this.channelzEnabled && this.transport) this.childrenTracker.unrefChild(this.transport.getChannelzRef());
                    (Z = this.transport) === null || Z === void 0 || Z.shutdown(), this.transport = null;
                    break;
                default:
                    throw Error(`Invalid state: unknown ConnectivityState ${Q}`)
            }
            for (let J of this.stateListeners) J(this, Y, Q, this.keepaliveTime, B);
            return !0
        }
        ref() {
            this.refTrace("refcount " + this.refcount + " -> " + (this.refcount + 1)), this.refcount += 1
        }
        unref() {
            if (this.refTrace("refcount " + this.refcount + " -> " + (this.refcount - 1)), this.refcount -= 1, this.refcount === 0) this.channelzTrace.addTrace("CT_INFO", "Shutting down"), (0, Qb.unregisterChannelzRef)(this.channelzRef), this.secureConnector.destroy(), process.nextTick(() => {
                this.transitionToState([NZ.ConnectivityState.CONNECTING, NZ.ConnectivityState.READY], NZ.ConnectivityState.IDLE)
            })
        }
        unrefIfOneRef() {
            if (this.refcount === 1) return this.unref(), !0;
            return !1
        }
        createCall(A, Q, B, G) {
            if (!this.transport) throw Error("Cannot create call, subchannel not READY");
            let Z;
            if (this.channelzEnabled) this.callTracker.addCallStarted(), this.streamTracker.addCallStarted(), Z = {
                onCallEnd: (Y) => {
                    if (Y.code === fZ1.Status.OK) this.callTracker.addCallSucceeded();
                    else this.callTracker.addCallFailed()
                }
            };
            else Z = {};
            return this.transport.createCall(A, Q, B, G, Z)
        }
        startConnecting() {
            process.nextTick(() => {
                if (!this.transitionToState([NZ.ConnectivityState.IDLE], NZ.ConnectivityState.CONNECTING)) {
                    if (this.connectivityState === NZ.ConnectivityState.TRANSIENT_FAILURE) this.continueConnecting = !0
                }
            })
        }
        getConnectivityState() {
            return this.connectivityState
        }
        addConnectivityStateListener(A) {
            this.stateListeners.add(A)
        }
        removeConnectivityStateListener(A) {
            this.stateListeners.delete(A)
        }
        resetBackoff() {
            process.nextTick(() => {
                this.backoffTimeout.reset(), this.transitionToState([NZ.ConnectivityState.TRANSIENT_FAILURE], NZ.ConnectivityState.CONNECTING)
            })
        }
        getAddress() {
            return this.subchannelAddressString
        }
        getChannelzRef() {
            return this.channelzRef
        }
        isHealthy() {
            return !0
        }
        addHealthStateWatcher(A) {}
        removeHealthStateWatcher(A) {}
        getRealSubchannel() {
            return this
        }
        realSubchannelEquals(A) {
            return A.getRealSubchannel() === this
        }
        throttleKeepalive(A) {
            if (A > this.keepaliveTime) this.keepaliveTime = A
        }
        getCallCredentials() {
            return this.secureConnector.getCallCredentials()
        }
        getChannel() {
            if (!this.subchannelChannel) this.subchannelChannel = new TN5.SingleSubchannelChannel(this, this.channelTarget, this.options);
            return this.subchannelChannel
        }
        addDataWatcher(A) {
            throw Error("Not implemented")
        }
        getOrCreateDataProducer(A, Q) {
            let B = this.dataProducers.get(A);
            if (B) return B;
            let G = Q(this);
            return this.dataProducers.set(A, G), G
        }
        removeDataProducer(A) {
            this.dataProducers.delete(A)
        }
    }
    X$2.Subchannel = J$2
});
