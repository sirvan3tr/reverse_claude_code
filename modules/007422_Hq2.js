var Hq2 = U((Kq2) => {
    Object.defineProperty(Kq2, "__esModule", {
        value: !0
    });
    Kq2.WeightedRoundRobinLoadBalancingConfig = void 0;
    Kq2.setup = vR5;
    var KD = O$(),
        OR5 = E3(),
        zL = CxA(),
        Jq2 = io(),
        MR5 = wxA(),
        RR5 = eZ(),
        Xq2 = rZ1(),
        mVA = pm(),
        _R5 = Gq2(),
        Zq2 = lw(),
        jR5 = "weighted_round_robin";

    function DK0(A) {
        RR5.trace(OR5.LogVerbosity.DEBUG, jR5, A)
    }
    var FK0 = "weighted_round_robin",
        TR5 = 1e4,
        PR5 = 1e4,
        SR5 = 180000,
        xR5 = 1000,
        yR5 = 1;

    function Yq2(A, Q, B) {
        if (Q in A && A[Q] !== void 0 && typeof A[Q] !== B) throw Error(`weighted round robin config ${Q} parse error: expected ${B}, got ${typeof A[Q]}`)
    }

    function IY1(A, Q) {
        if (Q in A && A[Q] !== void 0 && A[Q] !== null) {
            let B;
            if ((0, zL.isDuration)(A[Q])) B = A[Q];
            else if ((0, zL.isDurationMessage)(A[Q])) B = (0, zL.durationMessageToDuration)(A[Q]);
            else if (typeof A[Q] === "string") {
                let G = (0, zL.parseDuration)(A[Q]);
                if (!G) throw Error(`weighted round robin config ${Q}: failed to parse duration string ${A[Q]}`);
                B = G
            } else throw Error(`weighted round robin config ${Q}: expected duration, got ${typeof A[Q]}`);
            return (0, zL.durationToMs)(B)
        }
        return null
    }
    class MxA {
        constructor(A, Q, B, G, Z, Y) {
            this.enableOobLoadReport = A !== null && A !== void 0 ? A : !1, this.oobLoadReportingPeriodMs = Q !== null && Q !== void 0 ? Q : TR5, this.blackoutPeriodMs = B !== null && B !== void 0 ? B : PR5, this.weightExpirationPeriodMs = G !== null && G !== void 0 ? G : SR5, this.weightUpdatePeriodMs = Math.max(Z !== null && Z !== void 0 ? Z : xR5, 100), this.errorUtilizationPenalty = Y !== null && Y !== void 0 ? Y : yR5
        }
        getLoadBalancerName() {
            return FK0
        }
        toJsonObject() {
            return {
                enable_oob_load_report: this.enableOobLoadReport,
                oob_load_reporting_period: (0, zL.durationToString)((0, zL.msToDuration)(this.oobLoadReportingPeriodMs)),
                blackout_period: (0, zL.durationToString)((0, zL.msToDuration)(this.blackoutPeriodMs)),
                weight_expiration_period: (0, zL.durationToString)((0, zL.msToDuration)(this.weightExpirationPeriodMs)),
                weight_update_period: (0, zL.durationToString)((0, zL.msToDuration)(this.weightUpdatePeriodMs)),
                error_utilization_penalty: this.errorUtilizationPenalty
            }
        }
        static createFromJson(A) {
            if (Yq2(A, "enable_oob_load_report", "boolean"), Yq2(A, "error_utilization_penalty", "number"), A.error_utilization_penalty < 0) throw Error("weighted round robin config error_utilization_penalty < 0");
            return new MxA(A.enable_oob_load_report, IY1(A, "oob_load_reporting_period"), IY1(A, "blackout_period"), IY1(A, "weight_expiration_period"), IY1(A, "weight_update_period"), A.error_utilization_penalty)
        }
        getEnableOobLoadReport() {
            return this.enableOobLoadReport
        }
        getOobLoadReportingPeriodMs() {
            return this.oobLoadReportingPeriodMs
        }
        getBlackoutPeriodMs() {
            return this.blackoutPeriodMs
        }
        getWeightExpirationPeriodMs() {
            return this.weightExpirationPeriodMs
        }
        getWeightUpdatePeriodMs() {
            return this.weightUpdatePeriodMs
        }
        getErrorUtilizationPenalty() {
            return this.errorUtilizationPenalty
        }
    }
    Kq2.WeightedRoundRobinLoadBalancingConfig = MxA;
    class Iq2 {
        constructor(A, Q) {
            this.metricsHandler = Q, this.queue = new _R5.PriorityQueue((Z, Y) => Z.deadline < Y.deadline);
            let B = A.filter((Z) => Z.weight > 0),
                G;
            if (B.length < 2) G = 1;
            else {
                let Z = 0;
                for (let {
                        weight: Y
                    }
                    of B) Z += Y;
                G = Z / B.length
            }
            for (let Z of A) {
                let Y = Z.weight > 0 ? 1 / Z.weight : G;
                this.queue.push({
                    endpointName: Z.endpointName,
                    picker: Z.picker,
                    period: Y,
                    deadline: Math.random() * Y
                })
            }
        }
        pick(A) {
            let Q = this.queue.pop();
            this.queue.push(Object.assign(Object.assign({}, Q), {
                deadline: Q.deadline + Q.period
            }));
            let B = Q.picker.pick(A);
            if (B.pickResultType === mVA.PickResultType.COMPLETE)
                if (this.metricsHandler) return Object.assign(Object.assign({}, B), {
                    onCallEnded: (0, Xq2.createMetricsReader)((G) => this.metricsHandler(G, Q.endpointName), B.onCallEnded)
                });
                else {
                    let G = B.subchannel;
                    return Object.assign(Object.assign({}, B), {
                        subchannel: G.getWrappedSubchannel()
                    })
                }
            else return B
        }
    }
    class Wq2 {
        constructor(A) {
            this.channelControlHelper = A, this.latestConfig = null, this.children = new Map, this.currentState = KD.ConnectivityState.IDLE, this.updatesPaused = !1, this.lastError = null, this.weightUpdateTimer = null
        }
        countChildrenWithState(A) {
            let Q = 0;
            for (let B of this.children.values())
                if (B.child.getConnectivityState() === A) Q += 1;
            return Q
        }
        updateWeight(A, Q) {
            var B, G;
            let {
                rps_fractional: Z,
                application_utilization: Y
            } = Q;
            if (Y > 0 && Z > 0) Y += Q.eps / Z * ((G = (B = this.latestConfig) === null || B === void 0 ? void 0 : B.getErrorUtilizationPenalty()) !== null && G !== void 0 ? G : 0);
            let J = Y === 0 ? 0 : Z / Y;
            if (J === 0) return;
            let X = new Date;
            if (A.nonEmptySince === null) A.nonEmptySince = X;
            A.lastUpdated = X, A.weight = J
        }
        getWeight(A) {
            if (!this.latestConfig) return 0;
            let Q = new Date().getTime();
            if (Q - A.lastUpdated.getTime() >= this.latestConfig.getWeightExpirationPeriodMs()) return A.nonEmptySince = null, 0;
            let B = this.latestConfig.getBlackoutPeriodMs();
            if (B > 0 && (A.nonEmptySince === null || Q - A.nonEmptySince.getTime() < B)) return 0;
            return A.weight
        }
        calculateAndUpdateState() {
            if (this.updatesPaused || !this.latestConfig) return;
            if (this.countChildrenWithState(KD.ConnectivityState.READY) > 0) {
                let A = [];
                for (let [B, G] of this.children) {
                    if (G.child.getConnectivityState() !== KD.ConnectivityState.READY) continue;
                    A.push({
                        endpointName: B,
                        picker: G.child.getPicker(),
                        weight: this.getWeight(G)
                    })
                }
                DK0("Created picker with weights: " + A.map((B) => B.endpointName + ":" + B.weight).join(","));
                let Q;
                if (!this.latestConfig.getEnableOobLoadReport()) Q = (B, G) => {
                    let Z = this.children.get(G);
                    if (Z) this.updateWeight(Z, B)
                };
                else Q = null;
                this.updateState(KD.ConnectivityState.READY, new Iq2(A, Q), null)
            } else if (this.countChildrenWithState(KD.ConnectivityState.CONNECTING) > 0) this.updateState(KD.ConnectivityState.CONNECTING, new mVA.QueuePicker(this), null);
            else if (this.countChildrenWithState(KD.ConnectivityState.TRANSIENT_FAILURE) > 0) {
                let A = `weighted_round_robin: No connection established. Last error: ${this.lastError}`;
                this.updateState(KD.ConnectivityState.TRANSIENT_FAILURE, new mVA.UnavailablePicker({
                    details: A
                }), A)
            } else this.updateState(KD.ConnectivityState.IDLE, new mVA.QueuePicker(this), null);
            for (let {
                    child: A
                }
                of this.children.values())
                if (A.getConnectivityState() === KD.ConnectivityState.IDLE) A.exitIdle()
        }
        updateState(A, Q, B) {
            DK0(KD.ConnectivityState[this.currentState] + " -> " + KD.ConnectivityState[A]), this.currentState = A, this.channelControlHelper.updateState(A, Q, B)
        }
        updateAddressList(A, Q, B, G) {
            var Z, Y;
            if (!(Q instanceof MxA)) return !1;
            if (!A.ok) {
                if (this.children.size === 0) this.updateState(KD.ConnectivityState.TRANSIENT_FAILURE, new mVA.UnavailablePicker(A.error), A.error.details);
                return !0
            }
            if (A.value.length === 0) {
                let I = `No addresses resolved. Resolution note: ${G}`;
                return this.updateState(KD.ConnectivityState.TRANSIENT_FAILURE, new mVA.UnavailablePicker({
                    details: I
                }), I), !1
            }
            DK0("Connect to endpoint list " + A.value.map(Zq2.endpointToString));
            let J = new Date,
                X = new Set;
            this.updatesPaused = !0, this.latestConfig = Q;
            for (let I of A.value) {
                let W = (0, Zq2.endpointToString)(I);
                X.add(W);
                let K = this.children.get(W);
                if (!K) K = {
                    child: new MR5.LeafLoadBalancer(I, (0, Jq2.createChildChannelControlHelper)(this.channelControlHelper, {
                        updateState: (V, H, D) => {
                            if (this.currentState === KD.ConnectivityState.READY && V !== KD.ConnectivityState.READY) this.channelControlHelper.requestReresolution();
                            if (V === KD.ConnectivityState.READY) K.nonEmptySince = null;
                            if (D) this.lastError = D;
                            this.calculateAndUpdateState()
                        },
                        createSubchannel: (V, H) => {
                            let D = this.channelControlHelper.createSubchannel(V, H);
                            if (K === null || K === void 0 ? void 0 : K.oobMetricsListener) return new Xq2.OrcaOobMetricsSubchannelWrapper(D, K.oobMetricsListener, this.latestConfig.getOobLoadReportingPeriodMs());
                            else return D
                        }
                    }), B, G),
                    lastUpdated: J,
                    nonEmptySince: null,
                    weight: 0,
                    oobMetricsListener: null
                }, this.children.set(W, K);
                if (Q.getEnableOobLoadReport()) K.oobMetricsListener = (V) => {
                    this.updateWeight(K, V)
                };
                else K.oobMetricsListener = null
            }
            for (let [I, W] of this.children)
                if (X.has(I)) W.child.startConnecting();
                else W.child.destroy(), this.children.delete(I);
            if (this.updatesPaused = !1, this.calculateAndUpdateState(), this.weightUpdateTimer) clearInterval(this.weightUpdateTimer);
            return this.weightUpdateTimer = (Y = (Z = setInterval(() => {
                if (this.currentState === KD.ConnectivityState.READY) this.calculateAndUpdateState()
            }, Q.getWeightUpdatePeriodMs())).unref) === null || Y === void 0 ? void 0 : Y.call(Z), !0
        }
        exitIdle() {}
        resetBackoff() {}
        destroy() {
            for (let A of this.children.values()) A.child.destroy();
            if (this.children.clear(), this.weightUpdateTimer) clearInterval(this.weightUpdateTimer)
        }
        getTypeName() {
            return FK0
        }
    }

    function vR5() {
        (0, Jq2.registerLoadBalancerType)(FK0, Wq2, MxA)
    }
});
