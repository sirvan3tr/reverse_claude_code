var ew2 = U((sw2) => {
    var JK0;
    Object.defineProperty(sw2, "__esModule", {
        value: !0
    });
    sw2.OutlierDetectionLoadBalancer = sw2.OutlierDetectionLoadBalancingConfig = void 0;
    sw2.setup = qR5;
    var VR5 = O$(),
        iw2 = E3(),
        E9A = CxA(),
        nw2 = AK0(),
        HR5 = io(),
        DR5 = AZ1(),
        FR5 = pm(),
        XK0 = lw(),
        ER5 = ExA(),
        zR5 = eZ(),
        CR5 = "outlier_detection";

    function WD(A) {
        zR5.trace(iw2.LogVerbosity.DEBUG, CR5, A)
    }
    var KK0 = "outlier_detection",
        $R5 = ((JK0 = process.env.GRPC_EXPERIMENTAL_ENABLE_OUTLIER_DETECTION) !== null && JK0 !== void 0 ? JK0 : "true") === "true",
        UR5 = {
            stdev_factor: 1900,
            enforcement_percentage: 100,
            minimum_hosts: 5,
            request_volume: 100
        },
        wR5 = {
            threshold: 85,
            enforcement_percentage: 100,
            minimum_hosts: 5,
            request_volume: 50
        };

    function gVA(A, Q, B, G) {
        if (Q in A && A[Q] !== void 0 && typeof A[Q] !== B) {
            let Z = G ? `${G}.${Q}` : Q;
            throw Error(`outlier detection config ${Z} parse error: expected ${B}, got ${typeof A[Q]}`)
        }
    }

    function IK0(A, Q, B) {
        let G = B ? `${B}.${Q}` : Q;
        if (Q in A && A[Q] !== void 0) {
            if (!(0, E9A.isDuration)(A[Q])) throw Error(`outlier detection config ${G} parse error: expected Duration, got ${typeof A[Q]}`);
            if (!(A[Q].seconds >= 0 && A[Q].seconds <= 315576000000 && A[Q].nanos >= 0 && A[Q].nanos <= 999999999)) throw Error(`outlier detection config ${G} parse error: values out of range for non-negative Duaration`)
        }
    }

    function JY1(A, Q, B) {
        let G = B ? `${B}.${Q}` : Q;
        if (gVA(A, Q, "number", B), Q in A && A[Q] !== void 0 && !(A[Q] >= 0 && A[Q] <= 100)) throw Error(`outlier detection config ${G} parse error: value out of range for percentage (0-100)`)
    }
    class LxA {
        constructor(A, Q, B, G, Z, Y, J) {
            if (this.childPolicy = J, J.getLoadBalancerName() === "pick_first") throw Error("outlier_detection LB policy cannot have a pick_first child policy");
            this.intervalMs = A !== null && A !== void 0 ? A : 1e4, this.baseEjectionTimeMs = Q !== null && Q !== void 0 ? Q : 30000, this.maxEjectionTimeMs = B !== null && B !== void 0 ? B : 300000, this.maxEjectionPercent = G !== null && G !== void 0 ? G : 10, this.successRateEjection = Z ? Object.assign(Object.assign({}, UR5), Z) : null, this.failurePercentageEjection = Y ? Object.assign(Object.assign({}, wR5), Y) : null
        }
        getLoadBalancerName() {
            return KK0
        }
        toJsonObject() {
            var A, Q;
            return {
                outlier_detection: {
                    interval: (0, E9A.msToDuration)(this.intervalMs),
                    base_ejection_time: (0, E9A.msToDuration)(this.baseEjectionTimeMs),
                    max_ejection_time: (0, E9A.msToDuration)(this.maxEjectionTimeMs),
                    max_ejection_percent: this.maxEjectionPercent,
                    success_rate_ejection: (A = this.successRateEjection) !== null && A !== void 0 ? A : void 0,
                    failure_percentage_ejection: (Q = this.failurePercentageEjection) !== null && Q !== void 0 ? Q : void 0,
                    child_policy: [this.childPolicy.toJsonObject()]
                }
            }
        }
        getIntervalMs() {
            return this.intervalMs
        }
        getBaseEjectionTimeMs() {
            return this.baseEjectionTimeMs
        }
        getMaxEjectionTimeMs() {
            return this.maxEjectionTimeMs
        }
        getMaxEjectionPercent() {
            return this.maxEjectionPercent
        }
        getSuccessRateEjectionConfig() {
            return this.successRateEjection
        }
        getFailurePercentageEjectionConfig() {
            return this.failurePercentageEjection
        }
        getChildPolicy() {
            return this.childPolicy
        }
        static createFromJson(A) {
            var Q;
            if (IK0(A, "interval"), IK0(A, "base_ejection_time"), IK0(A, "max_ejection_time"), JY1(A, "max_ejection_percent"), "success_rate_ejection" in A && A.success_rate_ejection !== void 0) {
                if (typeof A.success_rate_ejection !== "object") throw Error("outlier detection config success_rate_ejection must be an object");
                gVA(A.success_rate_ejection, "stdev_factor", "number", "success_rate_ejection"), JY1(A.success_rate_ejection, "enforcement_percentage", "success_rate_ejection"), gVA(A.success_rate_ejection, "minimum_hosts", "number", "success_rate_ejection"), gVA(A.success_rate_ejection, "request_volume", "number", "success_rate_ejection")
            }
            if ("failure_percentage_ejection" in A && A.failure_percentage_ejection !== void 0) {
                if (typeof A.failure_percentage_ejection !== "object") throw Error("outlier detection config failure_percentage_ejection must be an object");
                JY1(A.failure_percentage_ejection, "threshold", "failure_percentage_ejection"), JY1(A.failure_percentage_ejection, "enforcement_percentage", "failure_percentage_ejection"), gVA(A.failure_percentage_ejection, "minimum_hosts", "number", "failure_percentage_ejection"), gVA(A.failure_percentage_ejection, "request_volume", "number", "failure_percentage_ejection")
            }
            if (!("child_policy" in A) || !Array.isArray(A.child_policy)) throw Error("outlier detection config child_policy must be an array");
            let B = (0, HR5.selectLbConfigFromList)(A.child_policy);
            if (!B) throw Error("outlier detection config child_policy: no valid recognized policy found");
            return new LxA(A.interval ? (0, E9A.durationToMs)(A.interval) : null, A.base_ejection_time ? (0, E9A.durationToMs)(A.base_ejection_time) : null, A.max_ejection_time ? (0, E9A.durationToMs)(A.max_ejection_time) : null, (Q = A.max_ejection_percent) !== null && Q !== void 0 ? Q : null, A.success_rate_ejection, A.failure_percentage_ejection, B)
        }
    }
    sw2.OutlierDetectionLoadBalancingConfig = LxA;
    class aw2 extends ER5.BaseSubchannelWrapper {
        constructor(A, Q) {
            super(A);
            this.mapEntry = Q, this.refCount = 0
        }
        ref() {
            this.child.ref(), this.refCount += 1
        }
        unref() {
            if (this.child.unref(), this.refCount -= 1, this.refCount <= 0) {
                if (this.mapEntry) {
                    let A = this.mapEntry.subchannelWrappers.indexOf(this);
                    if (A >= 0) this.mapEntry.subchannelWrappers.splice(A, 1)
                }
            }
        }
        eject() {
            this.setHealthy(!1)
        }
        uneject() {
            this.setHealthy(!0)
        }
        getMapEntry() {
            return this.mapEntry
        }
        getWrappedSubchannel() {
            return this.child
        }
    }

    function WK0() {
        return {
            success: 0,
            failure: 0
        }
    }
    class ow2 {
        constructor() {
            this.activeBucket = WK0(), this.inactiveBucket = WK0()
        }
        addSuccess() {
            this.activeBucket.success += 1
        }
        addFailure() {
            this.activeBucket.failure += 1
        }
        switchBuckets() {
            this.inactiveBucket = this.activeBucket, this.activeBucket = WK0()
        }
        getLastSuccesses() {
            return this.inactiveBucket.success
        }
        getLastFailures() {
            return this.inactiveBucket.failure
        }
    }
    class rw2 {
        constructor(A, Q) {
            this.wrappedPicker = A, this.countCalls = Q
        }
        pick(A) {
            let Q = this.wrappedPicker.pick(A);
            if (Q.pickResultType === FR5.PickResultType.COMPLETE) {
                let B = Q.subchannel,
                    G = B.getMapEntry();
                if (G) {
                    let Z = Q.onCallEnded;
                    if (this.countCalls) Z = (Y, J, X) => {
                        var I;
                        if (Y === iw2.Status.OK) G.counter.addSuccess();
                        else G.counter.addFailure();
                        (I = Q.onCallEnded) === null || I === void 0 || I.call(Q, Y, J, X)
                    };
                    return Object.assign(Object.assign({}, Q), {
                        subchannel: B.getWrappedSubchannel(),
                        onCallEnded: Z
                    })
                } else return Object.assign(Object.assign({}, Q), {
                    subchannel: B.getWrappedSubchannel()
                })
            } else return Q
        }
    }
    class VK0 {
        constructor(A) {
            this.entryMap = new XK0.EndpointMap, this.latestConfig = null, this.timerStartTime = null, this.childBalancer = new DR5.ChildLoadBalancerHandler((0, nw2.createChildChannelControlHelper)(A, {
                createSubchannel: (Q, B) => {
                    let G = A.createSubchannel(Q, B),
                        Z = this.entryMap.getForSubchannelAddress(Q),
                        Y = new aw2(G, Z);
                    if ((Z === null || Z === void 0 ? void 0 : Z.currentEjectionTimestamp) !== null) Y.eject();
                    return Z === null || Z === void 0 || Z.subchannelWrappers.push(Y), Y
                },
                updateState: (Q, B, G) => {
                    if (Q === VR5.ConnectivityState.READY) A.updateState(Q, new rw2(B, this.isCountingEnabled()), G);
                    else A.updateState(Q, B, G)
                }
            })), this.ejectionTimer = setInterval(() => {}, 0), clearInterval(this.ejectionTimer)
        }
        isCountingEnabled() {
            return this.latestConfig !== null && (this.latestConfig.getSuccessRateEjectionConfig() !== null || this.latestConfig.getFailurePercentageEjectionConfig() !== null)
        }
        getCurrentEjectionPercent() {
            let A = 0;
            for (let Q of this.entryMap.values())
                if (Q.currentEjectionTimestamp !== null) A += 1;
            return A * 100 / this.entryMap.size
        }
        runSuccessRateCheck(A) {
            if (!this.latestConfig) return;
            let Q = this.latestConfig.getSuccessRateEjectionConfig();
            if (!Q) return;
            WD("Running success rate check");
            let B = Q.request_volume,
                G = 0,
                Z = [];
            for (let [K, V] of this.entryMap.entries()) {
                let H = V.counter.getLastSuccesses(),
                    D = V.counter.getLastFailures();
                if (WD("Stats for " + (0, XK0.endpointToString)(K) + ": successes=" + H + " failures=" + D + " targetRequestVolume=" + B), H + D >= B) G += 1, Z.push(H / (H + D))
            }
            if (WD("Found " + G + " success rate candidates; currentEjectionPercent=" + this.getCurrentEjectionPercent() + " successRates=[" + Z + "]"), G < Q.minimum_hosts) return;
            let Y = Z.reduce((K, V) => K + V) / Z.length,
                J = 0;
            for (let K of Z) {
                let V = K - Y;
                J += V * V
            }
            let X = J / Z.length,
                I = Math.sqrt(X),
                W = Y - I * (Q.stdev_factor / 1000);
            WD("stdev=" + I + " ejectionThreshold=" + W);
            for (let [K, V] of this.entryMap.entries()) {
                if (this.getCurrentEjectionPercent() >= this.latestConfig.getMaxEjectionPercent()) break;
                let H = V.counter.getLastSuccesses(),
                    D = V.counter.getLastFailures();
                if (H + D < B) continue;
                let F = H / (H + D);
                if (WD("Checking candidate " + K + " successRate=" + F), F < W) {
                    let E = Math.random() * 100;
                    if (WD("Candidate " + K + " randomNumber=" + E + " enforcement_percentage=" + Q.enforcement_percentage), E < Q.enforcement_percentage) WD("Ejecting candidate " + K), this.eject(V, A)
                }
            }
        }
        runFailurePercentageCheck(A) {
            if (!this.latestConfig) return;
            let Q = this.latestConfig.getFailurePercentageEjectionConfig();
            if (!Q) return;
            WD("Running failure percentage check. threshold=" + Q.threshold + " request volume threshold=" + Q.request_volume);
            let B = 0;
            for (let G of this.entryMap.values()) {
                let Z = G.counter.getLastSuccesses(),
                    Y = G.counter.getLastFailures();
                if (Z + Y >= Q.request_volume) B += 1
            }
            if (B < Q.minimum_hosts) return;
            for (let [G, Z] of this.entryMap.entries()) {
                if (this.getCurrentEjectionPercent() >= this.latestConfig.getMaxEjectionPercent()) break;
                let Y = Z.counter.getLastSuccesses(),
                    J = Z.counter.getLastFailures();
                if (WD("Candidate successes=" + Y + " failures=" + J), Y + J < Q.request_volume) continue;
                if (J * 100 / (J + Y) > Q.threshold) {
                    let I = Math.random() * 100;
                    if (WD("Candidate " + G + " randomNumber=" + I + " enforcement_percentage=" + Q.enforcement_percentage), I < Q.enforcement_percentage) WD("Ejecting candidate " + G), this.eject(Z, A)
                }
            }
        }
        eject(A, Q) {
            A.currentEjectionTimestamp = new Date, A.ejectionTimeMultiplier += 1;
            for (let B of A.subchannelWrappers) B.eject()
        }
        uneject(A) {
            A.currentEjectionTimestamp = null;
            for (let Q of A.subchannelWrappers) Q.uneject()
        }
        switchAllBuckets() {
            for (let A of this.entryMap.values()) A.counter.switchBuckets()
        }
        startTimer(A) {
            var Q, B;
            this.ejectionTimer = setTimeout(() => this.runChecks(), A), (B = (Q = this.ejectionTimer).unref) === null || B === void 0 || B.call(Q)
        }
        runChecks() {
            let A = new Date;
            if (WD("Ejection timer running"), this.switchAllBuckets(), !this.latestConfig) return;
            this.timerStartTime = A, this.startTimer(this.latestConfig.getIntervalMs()), this.runSuccessRateCheck(A), this.runFailurePercentageCheck(A);
            for (let [Q, B] of this.entryMap.entries())
                if (B.currentEjectionTimestamp === null) {
                    if (B.ejectionTimeMultiplier > 0) B.ejectionTimeMultiplier -= 1
                } else {
                    let G = this.latestConfig.getBaseEjectionTimeMs(),
                        Z = this.latestConfig.getMaxEjectionTimeMs(),
                        Y = new Date(B.currentEjectionTimestamp.getTime());
                    if (Y.setMilliseconds(Y.getMilliseconds() + Math.min(G * B.ejectionTimeMultiplier, Math.max(G, Z))), Y < new Date) WD("Unejecting " + Q), this.uneject(B)
                }
        }
        updateAddressList(A, Q, B, G) {
            if (!(Q instanceof LxA)) return !1;
            if (WD("Received update with config: " + JSON.stringify(Q.toJsonObject(), void 0, 2)), A.ok) {
                for (let Y of A.value)
                    if (!this.entryMap.has(Y)) WD("Adding map entry for " + (0, XK0.endpointToString)(Y)), this.entryMap.set(Y, {
                        counter: new ow2,
                        currentEjectionTimestamp: null,
                        ejectionTimeMultiplier: 0,
                        subchannelWrappers: []
                    });
                this.entryMap.deleteMissing(A.value)
            }
            let Z = Q.getChildPolicy();
            if (this.childBalancer.updateAddressList(A, Z, B, G), Q.getSuccessRateEjectionConfig() || Q.getFailurePercentageEjectionConfig())
                if (this.timerStartTime) {
                    WD("Previous timer existed. Replacing timer"), clearTimeout(this.ejectionTimer);
                    let Y = Q.getIntervalMs() - (new Date().getTime() - this.timerStartTime.getTime());
                    this.startTimer(Y)
                } else WD("Starting new timer"), this.timerStartTime = new Date, this.startTimer(Q.getIntervalMs()), this.switchAllBuckets();
            else {
                WD("Counting disabled. Cancelling timer."), this.timerStartTime = null, clearTimeout(this.ejectionTimer);
                for (let Y of this.entryMap.values()) this.uneject(Y), Y.ejectionTimeMultiplier = 0
            }
            return this.latestConfig = Q, !0
        }
        exitIdle() {
            this.childBalancer.exitIdle()
        }
        resetBackoff() {
            this.childBalancer.resetBackoff()
        }
        destroy() {
            clearTimeout(this.ejectionTimer), this.childBalancer.destroy()
        }
        getTypeName() {
            return KK0
        }
    }
    sw2.OutlierDetectionLoadBalancer = VK0;

    function qR5() {
        if ($R5)(0, nw2.registerLoadBalancerType)(KK0, VK0, LxA)
    }
});
