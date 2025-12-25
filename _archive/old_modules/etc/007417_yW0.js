var yW0 = U((WU2) => {
    Object.defineProperty(WU2, "__esModule", {
        value: !0
    });
    WU2.InternalChannel = WU2.SUBCHANNEL_ARGS_EXCLUDE_KEY_PREFIX = void 0;
    var nL5 = DVA(),
        aL5 = vF2(),
        oL5 = f$2(),
        xW0 = pm(),
        rL5 = JD(),
        Qr = E3(),
        sL5 = kZ1(),
        tL5 = FW0(),
        ZU2 = mP(),
        lZ1 = eZ(),
        eL5 = LW0(),
        iZ1 = L$(),
        A_ = O$(),
        zxA = eo(),
        AO5 = p$2(),
        QO5 = jVA(),
        BO5 = a$2(),
        PW0 = yZ1(),
        GO5 = IxA(),
        SW0 = AU2(),
        ZO5 = ExA(),
        YO5 = 2147483647,
        JO5 = 1000,
        XO5 = 1800000,
        nZ1 = new Map,
        IO5 = 16777216,
        WO5 = 1048576;
    class YU2 extends ZO5.BaseSubchannelWrapper {
        constructor(A, Q) {
            super(A);
            this.channel = Q, this.refCount = 0, this.subchannelStateListener = (B, G, Z, Y) => {
                Q.throttleKeepalive(Y)
            }
        }
        ref() {
            if (this.refCount === 0) this.child.addConnectivityStateListener(this.subchannelStateListener), this.channel.addWrappedSubchannel(this);
            this.child.ref(), this.refCount += 1
        }
        unref() {
            if (this.child.unref(), this.refCount -= 1, this.refCount <= 0) this.child.removeConnectivityStateListener(this.subchannelStateListener), this.channel.removeWrappedSubchannel(this)
        }
    }
    class JU2 {
        pick(A) {
            return {
                pickResultType: xW0.PickResultType.DROP,
                status: {
                    code: Qr.Status.UNAVAILABLE,
                    details: "Channel closed before call started",
                    metadata: new rL5.Metadata
                },
                subchannel: null,
                onCallStarted: null,
                onCallEnded: null
            }
        }
    }
    WU2.SUBCHANNEL_ARGS_EXCLUDE_KEY_PREFIX = "grpc.internal.no_subchannel";
    class XU2 {
        constructor(A) {
            this.target = A, this.trace = new zxA.ChannelzTrace, this.callTracker = new zxA.ChannelzCallTracker, this.childrenTracker = new zxA.ChannelzChildrenTracker, this.state = A_.ConnectivityState.IDLE
        }
        getChannelzInfoCallback() {
            return () => {
                return {
                    target: this.target,
                    state: this.state,
                    trace: this.trace,
                    callTracker: this.callTracker,
                    children: this.childrenTracker.getChildLists()
                }
            }
        }
    }
    class IU2 {
        constructor(A, Q, B) {
            var G, Z, Y, J, X, I;
            if (this.credentials = Q, this.options = B, this.connectivityState = A_.ConnectivityState.IDLE, this.currentPicker = new xW0.UnavailablePicker, this.configSelectionQueue = [], this.pickQueue = [], this.connectivityStateWatchers = [], this.callRefTimer = null, this.configSelector = null, this.currentResolutionError = null, this.wrappedSubchannels = new Set, this.callCount = 0, this.idleTimer = null, this.channelzEnabled = !0, this.randomChannelId = Math.floor(Math.random() * Number.MAX_SAFE_INTEGER), typeof A !== "string") throw TypeError("Channel target must be a string");
            if (!(Q instanceof nL5.ChannelCredentials)) throw TypeError("Channel credentials must be a ChannelCredentials object");
            if (B) {
                if (typeof B !== "object") throw TypeError("Channel options must be an object")
            }
            this.channelzInfoTracker = new XU2(A);
            let W = (0, iZ1.parseUri)(A);
            if (W === null) throw Error(`Could not parse target name "${A}"`);
            let K = (0, ZU2.mapUriDefaultScheme)(W);
            if (K === null) throw Error(`Could not find a default scheme for target name "${A}"`);
            if (this.options["grpc.enable_channelz"] === 0) this.channelzEnabled = !1;
            if (this.channelzRef = (0, zxA.registerChannelzChannel)(A, this.channelzInfoTracker.getChannelzInfoCallback(), this.channelzEnabled), this.channelzEnabled) this.channelzInfoTracker.trace.addTrace("CT_INFO", "Channel created");
            if (this.options["grpc.default_authority"]) this.defaultAuthority = this.options["grpc.default_authority"];
            else this.defaultAuthority = (0, ZU2.getDefaultAuthority)(K);
            let V = (0, eL5.mapProxyName)(K, B);
            this.target = V.target, this.options = Object.assign({}, this.options, V.extraOptions), this.subchannelPool = (0, oL5.getSubchannelPool)(((G = this.options["grpc.use_local_subchannel_pool"]) !== null && G !== void 0 ? G : 0) === 0), this.retryBufferTracker = new SW0.MessageBufferTracker((Z = this.options["grpc.retry_buffer_size"]) !== null && Z !== void 0 ? Z : IO5, (Y = this.options["grpc.per_rpc_retry_buffer_size"]) !== null && Y !== void 0 ? Y : WO5), this.keepaliveTime = (J = this.options["grpc.keepalive_time_ms"]) !== null && J !== void 0 ? J : -1, this.idleTimeoutMs = Math.max((X = this.options["grpc.client_idle_timeout_ms"]) !== null && X !== void 0 ? X : XO5, JO5);
            let H = {
                createSubchannel: (F, E) => {
                    let z = {};
                    for (let [N, M] of Object.entries(E))
                        if (!N.startsWith(WU2.SUBCHANNEL_ARGS_EXCLUDE_KEY_PREFIX)) z[N] = M;
                    let $ = this.subchannelPool.getOrCreateSubchannel(this.target, F, z, this.credentials);
                    if ($.throttleKeepalive(this.keepaliveTime), this.channelzEnabled) this.channelzInfoTracker.trace.addTrace("CT_INFO", "Created subchannel or used existing subchannel", $.getChannelzRef());
                    return new YU2($, this)
                },
                updateState: (F, E) => {
                    this.currentPicker = E;
                    let z = this.pickQueue.slice();
                    if (this.pickQueue = [], z.length > 0) this.callRefTimerUnref();
                    for (let $ of z) $.doPick();
                    this.updateState(F)
                },
                requestReresolution: () => {
                    throw Error("Resolving load balancer should never call requestReresolution")
                },
                addChannelzChild: (F) => {
                    if (this.channelzEnabled) this.channelzInfoTracker.childrenTracker.refChild(F)
                },
                removeChannelzChild: (F) => {
                    if (this.channelzEnabled) this.channelzInfoTracker.childrenTracker.unrefChild(F)
                }
            };
            this.resolvingLoadBalancer = new aL5.ResolvingLoadBalancer(this.target, H, this.options, (F, E) => {
                var z;
                if (F.retryThrottling) nZ1.set(this.getTarget(), new SW0.RetryThrottler(F.retryThrottling.maxTokens, F.retryThrottling.tokenRatio, nZ1.get(this.getTarget())));
                else nZ1.delete(this.getTarget());
                if (this.channelzEnabled) this.channelzInfoTracker.trace.addTrace("CT_INFO", "Address resolution succeeded");
                (z = this.configSelector) === null || z === void 0 || z.unref(), this.configSelector = E, this.currentResolutionError = null, process.nextTick(() => {
                    let $ = this.configSelectionQueue;
                    if (this.configSelectionQueue = [], $.length > 0) this.callRefTimerUnref();
                    for (let L of $) L.getConfig()
                })
            }, (F) => {
                if (this.channelzEnabled) this.channelzInfoTracker.trace.addTrace("CT_WARNING", "Address resolution failed with code " + F.code + ' and details "' + F.details + '"');
                if (this.configSelectionQueue.length > 0) this.trace("Name resolution failed with calls queued for config selection");
                if (this.configSelector === null) this.currentResolutionError = Object.assign(Object.assign({}, (0, GO5.restrictControlPlaneStatusCode)(F.code, F.details)), {
                    metadata: F.metadata
                });
                let E = this.configSelectionQueue;
                if (this.configSelectionQueue = [], E.length > 0) this.callRefTimerUnref();
                for (let z of E) z.reportResolverError(F)
            }), this.filterStackFactory = new sL5.FilterStackFactory([new tL5.CompressionFilterFactory(this, this.options)]), this.trace("Channel constructed with options " + JSON.stringify(B, void 0, 2));
            let D = Error();
            if ((0, lZ1.isTracerEnabled)("channel_stacktrace"))(0, lZ1.trace)(Qr.LogVerbosity.DEBUG, "channel_stacktrace", "(" + this.channelzRef.id + `) Channel constructed 
` + ((I = D.stack) === null || I === void 0 ? void 0 : I.substring(D.stack.indexOf(`
`) + 1)));
            this.lastActivityTimestamp = new Date
        }
        trace(A, Q) {
            (0, lZ1.trace)(Q !== null && Q !== void 0 ? Q : Qr.LogVerbosity.DEBUG, "channel", "(" + this.channelzRef.id + ") " + (0, iZ1.uriToString)(this.target) + " " + A)
        }
        callRefTimerRef() {
            var A, Q, B, G;
            if (!this.callRefTimer) this.callRefTimer = setInterval(() => {}, YO5);
            if (!((Q = (A = this.callRefTimer).hasRef) === null || Q === void 0 ? void 0 : Q.call(A))) this.trace("callRefTimer.ref | configSelectionQueue.length=" + this.configSelectionQueue.length + " pickQueue.length=" + this.pickQueue.length), (G = (B = this.callRefTimer).ref) === null || G === void 0 || G.call(B)
        }
        callRefTimerUnref() {
            var A, Q, B;
            if (!((A = this.callRefTimer) === null || A === void 0 ? void 0 : A.hasRef) || this.callRefTimer.hasRef()) this.trace("callRefTimer.unref | configSelectionQueue.length=" + this.configSelectionQueue.length + " pickQueue.length=" + this.pickQueue.length), (B = (Q = this.callRefTimer) === null || Q === void 0 ? void 0 : Q.unref) === null || B === void 0 || B.call(Q)
        }
        removeConnectivityStateWatcher(A) {
            let Q = this.connectivityStateWatchers.findIndex((B) => B === A);
            if (Q >= 0) this.connectivityStateWatchers.splice(Q, 1)
        }
        updateState(A) {
            if ((0, lZ1.trace)(Qr.LogVerbosity.DEBUG, "connectivity_state", "(" + this.channelzRef.id + ") " + (0, iZ1.uriToString)(this.target) + " " + A_.ConnectivityState[this.connectivityState] + " -> " + A_.ConnectivityState[A]), this.channelzEnabled) this.channelzInfoTracker.trace.addTrace("CT_INFO", "Connectivity state change to " + A_.ConnectivityState[A]);
            this.connectivityState = A, this.channelzInfoTracker.state = A;
            let Q = this.connectivityStateWatchers.slice();
            for (let B of Q)
                if (A !== B.currentState) {
                    if (B.timer) clearTimeout(B.timer);
                    this.removeConnectivityStateWatcher(B), B.callback()
                } if (A !== A_.ConnectivityState.TRANSIENT_FAILURE) this.currentResolutionError = null
        }
        throttleKeepalive(A) {
            if (A > this.keepaliveTime) {
                this.keepaliveTime = A;
                for (let Q of this.wrappedSubchannels) Q.throttleKeepalive(A)
            }
        }
        addWrappedSubchannel(A) {
            this.wrappedSubchannels.add(A)
        }
        removeWrappedSubchannel(A) {
            this.wrappedSubchannels.delete(A)
        }
        doPick(A, Q) {
            return this.currentPicker.pick({
                metadata: A,
                extraPickInfo: Q
            })
        }
        queueCallForPick(A) {
            this.pickQueue.push(A), this.callRefTimerRef()
        }
        getConfig(A, Q) {
            if (this.connectivityState !== A_.ConnectivityState.SHUTDOWN) this.resolvingLoadBalancer.exitIdle();
            if (this.configSelector) return {
                type: "SUCCESS",
                config: this.configSelector.invoke(A, Q, this.randomChannelId)
            };
            else if (this.currentResolutionError) return {
                type: "ERROR",
                error: this.currentResolutionError
            };
            else return {
                type: "NONE"
            }
        }
        queueCallForConfig(A) {
            this.configSelectionQueue.push(A), this.callRefTimerRef()
        }
        enterIdle() {
            if (this.resolvingLoadBalancer.destroy(), this.updateState(A_.ConnectivityState.IDLE), this.currentPicker = new xW0.QueuePicker(this.resolvingLoadBalancer), this.idleTimer) clearTimeout(this.idleTimer), this.idleTimer = null;
            if (this.callRefTimer) clearInterval(this.callRefTimer), this.callRefTimer = null
        }
        startIdleTimeout(A) {
            var Q, B;
            this.idleTimer = setTimeout(() => {
                if (this.callCount > 0) {
                    this.startIdleTimeout(this.idleTimeoutMs);
                    return
                }
                let Z = new Date().valueOf() - this.lastActivityTimestamp.valueOf();
                if (Z >= this.idleTimeoutMs) this.trace("Idle timer triggered after " + this.idleTimeoutMs + "ms of inactivity"), this.enterIdle();
                else this.startIdleTimeout(this.idleTimeoutMs - Z)
            }, A), (B = (Q = this.idleTimer).unref) === null || B === void 0 || B.call(Q)
        }
        maybeStartIdleTimer() {
            if (this.connectivityState !== A_.ConnectivityState.SHUTDOWN && !this.idleTimer) this.startIdleTimeout(this.idleTimeoutMs)
        }
        onCallStart() {
            if (this.channelzEnabled) this.channelzInfoTracker.callTracker.addCallStarted();
            this.callCount += 1
        }
        onCallEnd(A) {
            if (this.channelzEnabled)
                if (A.code === Qr.Status.OK) this.channelzInfoTracker.callTracker.addCallSucceeded();
                else this.channelzInfoTracker.callTracker.addCallFailed();
            this.callCount -= 1, this.lastActivityTimestamp = new Date, this.maybeStartIdleTimer()
        }
        createLoadBalancingCall(A, Q, B, G, Z) {
            let Y = (0, PW0.getNextCallNumber)();
            return this.trace("createLoadBalancingCall [" + Y + '] method="' + Q + '"'), new AO5.LoadBalancingCall(this, A, Q, B, G, Z, Y)
        }
        createRetryingCall(A, Q, B, G, Z) {
            let Y = (0, PW0.getNextCallNumber)();
            return this.trace("createRetryingCall [" + Y + '] method="' + Q + '"'), new SW0.RetryingCall(this, A, Q, B, G, Z, Y, this.retryBufferTracker, nZ1.get(this.getTarget()))
        }
        createResolvingCall(A, Q, B, G, Z) {
            let Y = (0, PW0.getNextCallNumber)();
            this.trace("createResolvingCall [" + Y + '] method="' + A + '", deadline=' + (0, QO5.deadlineToString)(Q));
            let J = {
                    deadline: Q,
                    flags: Z !== null && Z !== void 0 ? Z : Qr.Propagate.DEFAULTS,
                    host: B !== null && B !== void 0 ? B : this.defaultAuthority,
                    parentCall: G
                },
                X = new BO5.ResolvingCall(this, A, J, this.filterStackFactory.clone(), Y);
            return this.onCallStart(), X.addStatusWatcher((I) => {
                this.onCallEnd(I)
            }), X
        }
        close() {
            var A;
            this.resolvingLoadBalancer.destroy(), this.updateState(A_.ConnectivityState.SHUTDOWN), this.currentPicker = new JU2;
            for (let Q of this.configSelectionQueue) Q.cancelWithStatus(Qr.Status.UNAVAILABLE, "Channel closed before call started");
            this.configSelectionQueue = [];
            for (let Q of this.pickQueue) Q.cancelWithStatus(Qr.Status.UNAVAILABLE, "Channel closed before call started");
            if (this.pickQueue = [], this.callRefTimer) clearInterval(this.callRefTimer);
            if (this.idleTimer) clearTimeout(this.idleTimer);
            if (this.channelzEnabled)(0, zxA.unregisterChannelzRef)(this.channelzRef);
            this.subchannelPool.unrefUnusedSubchannels(), (A = this.configSelector) === null || A === void 0 || A.unref(), this.configSelector = null
        }
        getTarget() {
            return (0, iZ1.uriToString)(this.target)
        }
        getConnectivityState(A) {
            let Q = this.connectivityState;
            if (A) this.resolvingLoadBalancer.exitIdle(), this.lastActivityTimestamp = new Date, this.maybeStartIdleTimer();
            return Q
        }
        watchConnectivityState(A, Q, B) {
            if (this.connectivityState === A_.ConnectivityState.SHUTDOWN) throw Error("Channel has been shut down");
            let G = null;
            if (Q !== 1 / 0) {
                let Y = Q instanceof Date ? Q : new Date(Q),
                    J = new Date;
                if (Q === -1 / 0 || Y <= J) {
                    process.nextTick(B, Error("Deadline passed without connectivity state change"));
                    return
                }
                G = setTimeout(() => {
                    this.removeConnectivityStateWatcher(Z), B(Error("Deadline passed without connectivity state change"))
                }, Y.getTime() - J.getTime())
            }
            let Z = {
                currentState: A,
                callback: B,
                timer: G
            };
            this.connectivityStateWatchers.push(Z)
        }
        getChannelzRef() {
            return this.channelzRef
        }
        createCall(A, Q, B, G, Z) {
            if (typeof A !== "string") throw TypeError("Channel#createCall: method must be a string");
            if (!(typeof Q === "number" || Q instanceof Date)) throw TypeError("Channel#createCall: deadline must be a number or Date");
            if (this.connectivityState === A_.ConnectivityState.SHUTDOWN) throw Error("Channel has been shut down");
            return this.createResolvingCall(A, Q, B, G, Z)
        }
        getOptions() {
            return this.options
        }
    }
    WU2.InternalChannel = IU2
});
