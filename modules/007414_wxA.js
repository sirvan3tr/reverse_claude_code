var wxA = U(($w2) => {
    Object.defineProperty($w2, "__esModule", {
        value: !0
    });
    $w2.LeafLoadBalancer = $w2.PickFirstLoadBalancer = $w2.PickFirstLoadBalancingConfig = void 0;
    $w2.shuffled = Ew2;
    $w2.setup = _M5;
    var rW0 = io(),
        LW = O$(),
        Zr = pm(),
        Vw2 = lw(),
        wM5 = eZ(),
        qM5 = E3(),
        Hw2 = lw(),
        Dw2 = LA("net"),
        NM5 = Z9A(),
        LM5 = "pick_first";

    function $xA(A) {
        wM5.trace(qM5.LogVerbosity.DEBUG, LM5, A)
    }
    var UxA = "pick_first",
        OM5 = 250;
    class hVA {
        constructor(A) {
            this.shuffleAddressList = A
        }
        getLoadBalancerName() {
            return UxA
        }
        toJsonObject() {
            return {
                [UxA]: {
                    shuffleAddressList: this.shuffleAddressList
                }
            }
        }
        getShuffleAddressList() {
            return this.shuffleAddressList
        }
        static createFromJson(A) {
            if ("shuffleAddressList" in A && typeof A.shuffleAddressList !== "boolean") throw Error("pick_first config field shuffleAddressList must be a boolean if provided");
            return new hVA(A.shuffleAddressList === !0)
        }
    }
    $w2.PickFirstLoadBalancingConfig = hVA;
    class Fw2 {
        constructor(A) {
            this.subchannel = A
        }
        pick(A) {
            return {
                pickResultType: Zr.PickResultType.COMPLETE,
                subchannel: this.subchannel,
                status: null,
                onCallStarted: null,
                onCallEnded: null
            }
        }
    }

    function Ew2(A) {
        let Q = A.slice();
        for (let B = Q.length - 1; B > 1; B--) {
            let G = Math.floor(Math.random() * (B + 1)),
                Z = Q[B];
            Q[B] = Q[G], Q[G] = Z
        }
        return Q
    }

    function MM5(A) {
        if (A.length === 0) return [];
        let Q = [],
            B = [],
            G = [],
            Z = (0, Hw2.isTcpSubchannelAddress)(A[0]) && (0, Dw2.isIPv6)(A[0].host);
        for (let X of A)
            if ((0, Hw2.isTcpSubchannelAddress)(X) && (0, Dw2.isIPv6)(X.host)) B.push(X);
            else G.push(X);
        let Y = Z ? B : G,
            J = Z ? G : B;
        for (let X = 0; X < Math.max(Y.length, J.length); X++) {
            if (X < Y.length) Q.push(Y[X]);
            if (X < J.length) Q.push(J[X])
        }
        return Q
    }
    var zw2 = "grpc-node.internal.pick-first.report_health_status";
    class AY1 {
        constructor(A) {
            this.channelControlHelper = A, this.children = [], this.currentState = LW.ConnectivityState.IDLE, this.currentSubchannelIndex = 0, this.currentPick = null, this.subchannelStateListener = (Q, B, G, Z, Y) => {
                this.onSubchannelStateUpdate(Q, B, G, Y)
            }, this.pickedSubchannelHealthListener = () => this.calculateAndReportNewState(), this.stickyTransientFailureMode = !1, this.reportHealthStatus = !1, this.lastError = null, this.latestAddressList = null, this.latestOptions = {}, this.latestResolutionNote = "", this.connectionDelayTimeout = setTimeout(() => {}, 0), clearTimeout(this.connectionDelayTimeout)
        }
        allChildrenHaveReportedTF() {
            return this.children.every((A) => A.hasReportedTransientFailure)
        }
        resetChildrenReportedTF() {
            this.children.every((A) => A.hasReportedTransientFailure = !1)
        }
        calculateAndReportNewState() {
            var A;
            if (this.currentPick)
                if (this.reportHealthStatus && !this.currentPick.isHealthy()) {
                    let Q = `Picked subchannel ${this.currentPick.getAddress()} is unhealthy`;
                    this.updateState(LW.ConnectivityState.TRANSIENT_FAILURE, new Zr.UnavailablePicker({
                        details: Q
                    }), Q)
                } else this.updateState(LW.ConnectivityState.READY, new Fw2(this.currentPick), null);
            else if (((A = this.latestAddressList) === null || A === void 0 ? void 0 : A.length) === 0) {
                let Q = `No connection established. Last error: ${this.lastError}. Resolution note: ${this.latestResolutionNote}`;
                this.updateState(LW.ConnectivityState.TRANSIENT_FAILURE, new Zr.UnavailablePicker({
                    details: Q
                }), Q)
            } else if (this.children.length === 0) this.updateState(LW.ConnectivityState.IDLE, new Zr.QueuePicker(this), null);
            else if (this.stickyTransientFailureMode) {
                let Q = `No connection established. Last error: ${this.lastError}. Resolution note: ${this.latestResolutionNote}`;
                this.updateState(LW.ConnectivityState.TRANSIENT_FAILURE, new Zr.UnavailablePicker({
                    details: Q
                }), Q)
            } else this.updateState(LW.ConnectivityState.CONNECTING, new Zr.QueuePicker(this), null)
        }
        requestReresolution() {
            this.channelControlHelper.requestReresolution()
        }
        maybeEnterStickyTransientFailureMode() {
            if (!this.allChildrenHaveReportedTF()) return;
            if (this.requestReresolution(), this.resetChildrenReportedTF(), this.stickyTransientFailureMode) {
                this.calculateAndReportNewState();
                return
            }
            this.stickyTransientFailureMode = !0;
            for (let {
                    subchannel: A
                }
                of this.children) A.startConnecting();
            this.calculateAndReportNewState()
        }
        removeCurrentPick() {
            if (this.currentPick !== null) this.currentPick.removeConnectivityStateListener(this.subchannelStateListener), this.channelControlHelper.removeChannelzChild(this.currentPick.getChannelzRef()), this.currentPick.removeHealthStateWatcher(this.pickedSubchannelHealthListener), this.currentPick.unref(), this.currentPick = null
        }
        onSubchannelStateUpdate(A, Q, B, G) {
            var Z;
            if ((Z = this.currentPick) === null || Z === void 0 ? void 0 : Z.realSubchannelEquals(A)) {
                if (B !== LW.ConnectivityState.READY) this.removeCurrentPick(), this.calculateAndReportNewState();
                return
            }
            for (let [Y, J] of this.children.entries())
                if (A.realSubchannelEquals(J.subchannel)) {
                    if (B === LW.ConnectivityState.READY) this.pickSubchannel(J.subchannel);
                    if (B === LW.ConnectivityState.TRANSIENT_FAILURE) {
                        if (J.hasReportedTransientFailure = !0, G) this.lastError = G;
                        if (this.maybeEnterStickyTransientFailureMode(), Y === this.currentSubchannelIndex) this.startNextSubchannelConnecting(Y + 1)
                    }
                    J.subchannel.startConnecting();
                    return
                }
        }
        startNextSubchannelConnecting(A) {
            clearTimeout(this.connectionDelayTimeout);
            for (let [Q, B] of this.children.entries())
                if (Q >= A) {
                    let G = B.subchannel.getConnectivityState();
                    if (G === LW.ConnectivityState.IDLE || G === LW.ConnectivityState.CONNECTING) {
                        this.startConnecting(Q);
                        return
                    }
                } this.maybeEnterStickyTransientFailureMode()
        }
        startConnecting(A) {
            var Q, B;
            if (clearTimeout(this.connectionDelayTimeout), this.currentSubchannelIndex = A, this.children[A].subchannel.getConnectivityState() === LW.ConnectivityState.IDLE) $xA("Start connecting to subchannel with address " + this.children[A].subchannel.getAddress()), process.nextTick(() => {
                var G;
                (G = this.children[A]) === null || G === void 0 || G.subchannel.startConnecting()
            });
            this.connectionDelayTimeout = setTimeout(() => {
                this.startNextSubchannelConnecting(A + 1)
            }, OM5), (B = (Q = this.connectionDelayTimeout).unref) === null || B === void 0 || B.call(Q)
        }
        pickSubchannel(A) {
            $xA("Pick subchannel with address " + A.getAddress()), this.stickyTransientFailureMode = !1, A.ref(), this.channelControlHelper.addChannelzChild(A.getChannelzRef()), this.removeCurrentPick(), this.resetSubchannelList(), A.addConnectivityStateListener(this.subchannelStateListener), A.addHealthStateWatcher(this.pickedSubchannelHealthListener), this.currentPick = A, clearTimeout(this.connectionDelayTimeout), this.calculateAndReportNewState()
        }
        updateState(A, Q, B) {
            $xA(LW.ConnectivityState[this.currentState] + " -> " + LW.ConnectivityState[A]), this.currentState = A, this.channelControlHelper.updateState(A, Q, B)
        }
        resetSubchannelList() {
            for (let A of this.children) A.subchannel.removeConnectivityStateListener(this.subchannelStateListener), A.subchannel.unref(), this.channelControlHelper.removeChannelzChild(A.subchannel.getChannelzRef());
            this.currentSubchannelIndex = 0, this.children = []
        }
        connectToAddressList(A, Q) {
            $xA("connectToAddressList([" + A.map((G) => (0, Vw2.subchannelAddressToString)(G)) + "])");
            let B = A.map((G) => ({
                subchannel: this.channelControlHelper.createSubchannel(G, Q),
                hasReportedTransientFailure: !1
            }));
            for (let {
                    subchannel: G
                }
                of B)
                if (G.getConnectivityState() === LW.ConnectivityState.READY) {
                    this.pickSubchannel(G);
                    return
                } for (let {
                    subchannel: G
                }
                of B) G.ref(), this.channelControlHelper.addChannelzChild(G.getChannelzRef());
            this.resetSubchannelList(), this.children = B;
            for (let {
                    subchannel: G
                }
                of this.children) G.addConnectivityStateListener(this.subchannelStateListener);
            for (let G of this.children)
                if (G.subchannel.getConnectivityState() === LW.ConnectivityState.TRANSIENT_FAILURE) G.hasReportedTransientFailure = !0;
            this.startNextSubchannelConnecting(0), this.calculateAndReportNewState()
        }
        updateAddressList(A, Q, B, G) {
            if (!(Q instanceof hVA)) return !1;
            if (!A.ok) {
                if (this.children.length === 0 && this.currentPick === null) this.channelControlHelper.updateState(LW.ConnectivityState.TRANSIENT_FAILURE, new Zr.UnavailablePicker(A.error), A.error.details);
                return !0
            }
            let Z = A.value;
            if (this.reportHealthStatus = B[zw2], Q.getShuffleAddressList()) Z = Ew2(Z);
            let Y = [].concat(...Z.map((X) => X.addresses));
            $xA("updateAddressList([" + Y.map((X) => (0, Vw2.subchannelAddressToString)(X)) + "])");
            let J = MM5(Y);
            if (this.latestAddressList = J, this.latestOptions = B, this.connectToAddressList(J, B), this.latestResolutionNote = G, Y.length > 0) return !0;
            else return this.lastError = "No addresses resolved", !1
        }
        exitIdle() {
            if (this.currentState === LW.ConnectivityState.IDLE && this.latestAddressList) this.connectToAddressList(this.latestAddressList, this.latestOptions)
        }
        resetBackoff() {}
        destroy() {
            this.resetSubchannelList(), this.removeCurrentPick()
        }
        getTypeName() {
            return UxA
        }
    }
    $w2.PickFirstLoadBalancer = AY1;
    var RM5 = new hVA(!1);
    class Cw2 {
        constructor(A, Q, B, G) {
            this.endpoint = A, this.options = B, this.resolutionNote = G, this.latestState = LW.ConnectivityState.IDLE;
            let Z = (0, rW0.createChildChannelControlHelper)(Q, {
                updateState: (Y, J, X) => {
                    this.latestState = Y, this.latestPicker = J, Q.updateState(Y, J, X)
                }
            });
            this.pickFirstBalancer = new AY1(Z), this.latestPicker = new Zr.QueuePicker(this.pickFirstBalancer)
        }
        startConnecting() {
            this.pickFirstBalancer.updateAddressList((0, NM5.statusOrFromValue)([this.endpoint]), RM5, Object.assign(Object.assign({}, this.options), {
                [zw2]: !0
            }), this.resolutionNote)
        }
        updateEndpoint(A, Q) {
            if (this.options = Q, this.endpoint = A, this.latestState !== LW.ConnectivityState.IDLE) this.startConnecting()
        }
        getConnectivityState() {
            return this.latestState
        }
        getPicker() {
            return this.latestPicker
        }
        getEndpoint() {
            return this.endpoint
        }
        exitIdle() {
            this.pickFirstBalancer.exitIdle()
        }
        destroy() {
            this.pickFirstBalancer.destroy()
        }
    }
    $w2.LeafLoadBalancer = Cw2;

    function _M5() {
        (0, rW0.registerLoadBalancerType)(UxA, AY1, hVA), (0, rW0.registerDefaultLoadBalancerType)(UxA)
    }
});
