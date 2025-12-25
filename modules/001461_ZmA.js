class ZmA {
    constructor(A) {
        if (A = A || {}, this.version = TA4, this._options = this.context = A, this._renderer = A.renderer || null, this._trackedExperiments = new Set, this._completedChangeIds = new Set, this._trackedFeatures = {}, this.debug = !!A.debug, this._subscriptions = new Set, this.ready = !1, this._assigned = new Map, this._activeAutoExperiments = new Map, this._triggeredExpKeys = new Set, this._initialized = !1, this._redirectedUrl = "", this._deferredTrackingCalls = new Map, this._autoExperimentsAllowed = !A.disableExperimentsOnLoad, this._destroyCallbacks = [], this.logs = [], this.log = this.log.bind(this), this._saveDeferredTrack = this._saveDeferredTrack.bind(this), this._fireSubscriptions = this._fireSubscriptions.bind(this), this._recordChangedId = this._recordChangedId.bind(this), A.remoteEval) {
            if (A.decryptionKey) throw Error("Encryption is not available for remoteEval");
            if (!A.clientKey) throw Error("Missing clientKey");
            let Q = !1;
            try {
                Q = !!new URL(A.apiHost || "").hostname.match(/growthbook\.io$/i)
            } catch (B) {}
            if (Q) throw Error("Cannot use remoteEval on GrowthBook Cloud")
        } else if (A.cacheKeyAttributes) throw Error("cacheKeyAttributes are only used for remoteEval");
        if (A.stickyBucketService) {
            let Q = A.stickyBucketService;
            this._saveStickyBucketAssignmentDoc = (B) => {
                return Q.saveAssignments(B)
            }
        }
        if (A.plugins)
            for (let Q of A.plugins) Q(this);
        if (A.features) this.ready = !0;
        if (g3A && A.enableDevMode) window._growthbook = this, document.dispatchEvent(new Event("gbloaded"));
        if (A.experiments) this.ready = !0, this._updateAllAutoExperiments();
        if (this._options.stickyBucketService && this._options.stickyBucketAssignmentDocs)
            for (let Q in this._options.stickyBucketAssignmentDocs) {
                let B = this._options.stickyBucketAssignmentDocs[Q];
                if (B) this._options.stickyBucketService.saveAssignments(B).catch(() => {})
            }
        if (this.ready) this.refreshStickyBuckets(this.getPayload())
    }
    async setPayload(A) {
        this._payload = A;
        let Q = await zAQ(A, this._options.decryptionKey);
        if (this._decryptedPayload = Q, await this.refreshStickyBuckets(Q), Q.features) this._options.features = Q.features;
        if (Q.savedGroups) this._options.savedGroups = Q.savedGroups;
        if (Q.experiments) this._options.experiments = Q.experiments, this._updateAllAutoExperiments();
        this.ready = !0, this._render()
    }
    initSync(A) {
        this._initialized = !0;
        let Q = A.payload;
        if (Q.encryptedExperiments || Q.encryptedFeatures) throw Error("initSync does not support encrypted payloads");
        if (this._options.stickyBucketService && !this._options.stickyBucketAssignmentDocs) this._options.stickyBucketAssignmentDocs = this.generateStickyBucketAssignmentDocsSync(this._options.stickyBucketService, Q);
        if (this._payload = Q, this._decryptedPayload = Q, Q.features) this._options.features = Q.features;
        if (Q.experiments) this._options.experiments = Q.experiments, this._updateAllAutoExperiments();
        return this.ready = !0, luA(this, A), this
    }
    async init(A) {
        if (this._initialized = !0, A = A || {}, A.cacheSettings) pe0(A.cacheSettings);
        if (A.payload) return await this.setPayload(A.payload), luA(this, A), {
            success: !0,
            source: "init"
        };
        else {
            let {
                data: Q,
                ...B
            } = await this._refresh({
                ...A,
                allowStale: !0
            });
            return luA(this, A), await this.setPayload(Q || {}), B
        }
    }
    async loadFeatures(A) {
        A = A || {}, await this.init({
            skipCache: A.skipCache,
            timeout: A.timeout,
            streaming: (this._options.backgroundSync ?? !0) && (A.autoRefresh || this._options.subscribeToChanges)
        })
    }
    async refreshFeatures(A) {
        let Q = await this._refresh({
            ...A || {},
            allowStale: !1
        });
        if (Q.data) await this.setPayload(Q.data)
    }
    getApiInfo() {
        return [this.getApiHosts().apiHost, this.getClientKey()]
    }
    getApiHosts() {
        return CAQ(this._options)
    }
    getClientKey() {
        return this._options.clientKey || ""
    }
    getPayload() {
        return this._payload || {
            features: this.getFeatures(),
            experiments: this.getExperiments()
        }
    }
    getDecryptedPayload() {
        return this._decryptedPayload || this.getPayload()
    }
    isRemoteEval() {
        return this._options.remoteEval || !1
    }
    getCacheKeyAttributes() {
        return this._options.cacheKeyAttributes
    }
    async _refresh(A) {
        let {
            timeout: Q,
            skipCache: B,
            allowStale: G,
            streaming: Z
        } = A;
        if (!this._options.clientKey) throw Error("Missing clientKey");
        return ce0({
            instance: this,
            timeout: Q,
            skipCache: B || this._options.disableCache,
            allowStale: G,
            backgroundSync: Z ?? this._options.backgroundSync ?? !0
        })
    }
    _render() {
        if (this._renderer) try {
            this._renderer()
        } catch (A) {
            console.error("Failed to render", A)
        }
    }
    setFeatures(A) {
        this._options.features = A, this.ready = !0, this._render()
    }
    async setEncryptedFeatures(A, Q, B) {
        let G = await Xe(A, Q || this._options.decryptionKey, B);
        this.setFeatures(JSON.parse(G))
    }
    setExperiments(A) {
        this._options.experiments = A, this.ready = !0, this._updateAllAutoExperiments()
    }
    async setEncryptedExperiments(A, Q, B) {
        let G = await Xe(A, Q || this._options.decryptionKey, B);
        this.setExperiments(JSON.parse(G))
    }
    async setAttributes(A) {
        if (this._options.attributes = A, this._options.stickyBucketService) await this.refreshStickyBuckets();
        if (this._options.remoteEval) {
            await this._refreshForRemoteEval();
            return
        }
        this._render(), this._updateAllAutoExperiments()
    }
    async updateAttributes(A) {
        return this.setAttributes({
            ...this._options.attributes,
            ...A
        })
    }
    async setAttributeOverrides(A) {
        if (this._options.attributeOverrides = A, this._options.stickyBucketService) await this.refreshStickyBuckets();
        if (this._options.remoteEval) {
            await this._refreshForRemoteEval();
            return
        }
        this._render(), this._updateAllAutoExperiments()
    }
    async setForcedVariations(A) {
        if (this._options.forcedVariations = A || {}, this._options.remoteEval) {
            await this._refreshForRemoteEval();
            return
        }
        this._render(), this._updateAllAutoExperiments()
    }
    setForcedFeatures(A) {
        this._options.forcedFeatureValues = A, this._render()
    }
    async setURL(A) {
        if (A === this._options.url) return;
        if (this._options.url = A, this._redirectedUrl = "", this._options.remoteEval) {
            await this._refreshForRemoteEval(), this._updateAllAutoExperiments(!0);
            return
        }
        this._updateAllAutoExperiments(!0)
    }
    getAttributes() {
        return {
            ...this._options.attributes,
            ...this._options.attributeOverrides
        }
    }
    getForcedVariations() {
        return this._options.forcedVariations || {}
    }
    getForcedFeatures() {
        return this._options.forcedFeatureValues || new Map
    }
    getStickyBucketAssignmentDocs() {
        return this._options.stickyBucketAssignmentDocs || {}
    }
    getUrl() {
        return this._options.url || ""
    }
    getFeatures() {
        return this._options.features || {}
    }
    getExperiments() {
        return this._options.experiments || []
    }
    getCompletedChangeIds() {
        return Array.from(this._completedChangeIds)
    }
    subscribe(A) {
        return this._subscriptions.add(A), () => {
            this._subscriptions.delete(A)
        }
    }
    async _refreshForRemoteEval() {
        if (!this._options.remoteEval) return;
        if (!this._initialized) return;
        let A = await this._refresh({
            allowStale: !1
        });
        if (A.data) await this.setPayload(A.data)
    }
    getAllResults() {
        return new Map(this._assigned)
    }
    onDestroy(A) {
        this._destroyCallbacks.push(A)
    }
    isDestroyed() {
        return !!this._destroyed
    }
    destroy() {
        if (this._destroyed = !0, this._destroyCallbacks.forEach((A) => {
                try {
                    A()
                } catch (Q) {
                    console.error(Q)
                }
            }), this._subscriptions.clear(), this._assigned.clear(), this._trackedExperiments.clear(), this._completedChangeIds.clear(), this._deferredTrackingCalls.clear(), this._trackedFeatures = {}, this._destroyCallbacks = [], this._payload = void 0, this._saveStickyBucketAssignmentDoc = void 0, le0(this), this.logs = [], g3A && window._growthbook === this) delete window._growthbook;
        this._activeAutoExperiments.forEach((A) => {
            A.undo()
        }), this._activeAutoExperiments.clear(), this._triggeredExpKeys.clear()
    }
    setRenderer(A) {
        this._renderer = A
    }
    forceVariation(A, Q) {
        if (this._options.forcedVariations = this._options.forcedVariations || {}, this._options.forcedVariations[A] = Q, this._options.remoteEval) {
            this._refreshForRemoteEval();
            return
        }
        this._updateAllAutoExperiments(), this._render()
    }
    run(A) {
        let {
            result: Q
        } = BmA(A, null, this._getEvalContext());
        return this._fireSubscriptions(A, Q), Q
    }
    triggerExperiment(A) {
        if (this._triggeredExpKeys.add(A), !this._options.experiments) return null;
        return this._options.experiments.filter((B) => B.key === A).map((B) => {
            return this._runAutoExperiment(B)
        }).filter((B) => B !== null)
    }
    triggerAutoExperiments() {
        this._autoExperimentsAllowed = !0, this._updateAllAutoExperiments(!0)
    }
    _getEvalContext() {
        return {
            user: this._getUserContext(),
            global: this._getGlobalContext(),
            stack: {
                evaluatedFeatures: new Set
            }
        }
    }
    _getUserContext() {
        return {
            attributes: this._options.user ? {
                ...this._options.user,
                ...this._options.attributes
            } : this._options.attributes,
            enableDevMode: this._options.enableDevMode,
            blockedChangeIds: this._options.blockedChangeIds,
            stickyBucketAssignmentDocs: this._options.stickyBucketAssignmentDocs,
            url: this._getContextUrl(),
            forcedVariations: this._options.forcedVariations,
            forcedFeatureValues: this._options.forcedFeatureValues,
            attributeOverrides: this._options.attributeOverrides,
            saveStickyBucketAssignmentDoc: this._saveStickyBucketAssignmentDoc,
            trackingCallback: this._options.trackingCallback,
            onFeatureUsage: this._options.onFeatureUsage,
            devLogs: this.logs,
            trackedExperiments: this._trackedExperiments,
            trackedFeatureUsage: this._trackedFeatures
        }
    }
    _getGlobalContext() {
        return {
            features: this._options.features,
            experiments: this._options.experiments,
            log: this.log,
            enabled: this._options.enabled,
            qaMode: this._options.qaMode,
            savedGroups: this._options.savedGroups,
            groups: this._options.groups,
            overrides: this._options.overrides,
            onExperimentEval: this._subscriptions.size > 0 ? this._fireSubscriptions : void 0,
            recordChangeId: this._recordChangedId,
            saveDeferredTrack: this._saveDeferredTrack,
            eventLogger: this._options.eventLogger
        }
    }
    _runAutoExperiment(A, Q) {
        let B = this._activeAutoExperiments.get(A);
        if (A.manual && !this._triggeredExpKeys.has(A.key) && !B) return null;
        let G = this._isAutoExperimentBlockedByContext(A),
            Z, Y;
        if (G) Z = PJ(this._getEvalContext(), A, -1, !1, "");
        else({
            result: Z,
            trackingCall: Y
        } = BmA(A, null, this._getEvalContext())), this._fireSubscriptions(A, Z);
        let J = JSON.stringify(Z.value);
        if (!Q && Z.inExperiment && B && B.valueHash === J) return Z;
        if (B) this._undoActiveAutoExperiment(A);
        if (Z.inExperiment) {
            let X = duA(A);
            if (X === "redirect" && Z.value.urlRedirect && A.urlPatterns) {
                let I = A.persistQueryString ? ue0(this._getContextUrl(), Z.value.urlRedirect) : Z.value.urlRedirect;
                if (muA(I, A.urlPatterns)) return this.log("Skipping redirect because original URL matches redirect URL", {
                    id: A.key
                }), Z;
                this._redirectedUrl = I;
                let {
                    navigate: W,
                    delay: K
                } = this._getNavigateFunction();
                if (W)
                    if (g3A) Promise.all([...Y ? [puA(Y, this._options.maxNavigateDelay ?? 1000)] : [], new Promise((V) => window.setTimeout(V, this._options.navigateDelay ?? K))]).then(() => {
                        try {
                            W(I)
                        } catch (V) {
                            console.error(V)
                        }
                    });
                    else try {
                        W(I)
                    } catch (V) {
                        console.error(V)
                    }
            } else if (X === "visual") {
                let I = this._options.applyDomChangesCallback ? this._options.applyDomChangesCallback(Z.value) : this._applyDOMChanges(Z.value);
                if (I) this._activeAutoExperiments.set(A, {
                    undo: I,
                    valueHash: J
                })
            }
        }
        return Z
    }
    _undoActiveAutoExperiment(A) {
        let Q = this._activeAutoExperiments.get(A);
        if (Q) Q.undo(), this._activeAutoExperiments.delete(A)
    }
    _updateAllAutoExperiments(A) {
        if (!this._autoExperimentsAllowed) return;
        let Q = this._options.experiments || [],
            B = new Set(Q);
        this._activeAutoExperiments.forEach((G, Z) => {
            if (!B.has(Z)) G.undo(), this._activeAutoExperiments.delete(Z)
        });
        for (let G of Q) {
            let Z = this._runAutoExperiment(G, A);
            if (Z !== null && Z !== void 0 && Z.inExperiment && duA(G) === "redirect") break
        }
    }
    _fireSubscriptions(A, Q) {
        let B = A.key,
            G = this._assigned.get(B);
        if (!G || G.result.inExperiment !== Q.inExperiment || G.result.variationId !== Q.variationId) this._assigned.set(B, {
            experiment: A,
            result: Q
        }), this._subscriptions.forEach((Z) => {
            try {
                Z(A, Q)
            } catch (Y) {
                console.error(Y)
            }
        })
    }
    _recordChangedId(A) {
        this._completedChangeIds.add(A)
    }
    isOn(A) {
        return this.evalFeature(A).on
    }
    isOff(A) {
        return this.evalFeature(A).off
    }
    getFeatureValue(A, Q) {
        let B = this.evalFeature(A).value;
        return B === null ? Q : B
    }
    feature(A) {
        return this.evalFeature(A)
    }
    evalFeature(A) {
        return QmA(A, this._getEvalContext())
    }
    log(A, Q) {
        if (!this.debug) return;
        if (this._options.log) this._options.log(A, Q);
        else console.log(A, Q)
    }
    getDeferredTrackingCalls() {
        return Array.from(this._deferredTrackingCalls.values())
    }
    setDeferredTrackingCalls(A) {
        this._deferredTrackingCalls = new Map(A.filter((Q) => Q && Q.experiment && Q.result).map((Q) => {
            return [GmA(Q.experiment, Q.result), Q]
        }))
    }
    async fireDeferredTrackingCalls() {
        if (!this._options.trackingCallback) return;
        let A = [];
        this._deferredTrackingCalls.forEach((Q) => {
            if (!Q || !Q.experiment || !Q.result) console.error("Invalid deferred tracking call", {
                call: Q
            });
            else A.push(this._options.trackingCallback(Q.experiment, Q.result))
        }), this._deferredTrackingCalls.clear(), await Promise.all(A)
    }
    setTrackingCallback(A) {
        this._options.trackingCallback = A, this.fireDeferredTrackingCalls()
    }
    setEventLogger(A) {
        this._options.eventLogger = A
    }
    async logEvent(A, Q) {
        if (this._destroyed) {
            console.error("Cannot log event to destroyed GrowthBook instance");
            return
        }
        if (this._options.enableDevMode) this.logs.push({
            eventName: A,
            properties: Q,
            timestamp: Date.now().toString(),
            logType: "event"
        });
        if (this._options.eventLogger) try {
            await this._options.eventLogger(A, Q || {}, this._getUserContext())
        } catch (B) {
            console.error(B)
        } else console.error("No event logger configured")
    }
    _saveDeferredTrack(A) {
        this._deferredTrackingCalls.set(GmA(A.experiment, A.result), A)
    }
    _getContextUrl() {
        return this._options.url || (g3A ? window.location.href : "")
    }
    _isAutoExperimentBlockedByContext(A) {
        let Q = duA(A);
        if (Q === "visual") {
            if (this._options.disableVisualExperiments) return !0;
            if (this._options.disableJsInjection) {
                if (A.variations.some((B) => B.js)) return !0
            }
        } else if (Q === "redirect") {
            if (this._options.disableUrlRedirectExperiments) return !0;
            try {
                let B = new URL(this._getContextUrl());
                for (let G of A.variations) {
                    if (!G || !G.urlRedirect) continue;
                    let Z = new URL(G.urlRedirect);
                    if (this._options.disableCrossOriginUrlRedirectExperiments) {
                        if (Z.protocol !== B.protocol) return !0;
                        if (Z.host !== B.host) return !0
                    }
                }
            } catch (B) {
                return this.log("Error parsing current or redirect URL", {
                    id: A.key,
                    error: B
                }), !0
            }
        } else return !0;
        if (A.changeId && (this._options.blockedChangeIds || []).includes(A.changeId)) return !0;
        return !1
    }
    getRedirectUrl() {
        return this._redirectedUrl
    }
    _getNavigateFunction() {
        if (this._options.navigate) return {
            navigate: this._options.navigate,
            delay: 0
        };
        else if (g3A) return {
            navigate: (A) => {
                window.location.replace(A)
            },
            delay: 100
        };
        return {
            navigate: null,
            delay: 0
        }
    }
    _applyDOMChanges(A) {
        if (!g3A) return;
        let Q = [];
        if (A.css) {
            let B = document.createElement("style");
            B.innerHTML = A.css, document.head.appendChild(B), Q.push(() => B.remove())
        }
        if (A.js) {
            let B = document.createElement("script");
            if (B.innerHTML = A.js, this._options.jsInjectionNonce) B.nonce = this._options.jsInjectionNonce;
            document.head.appendChild(B), Q.push(() => B.remove())
        }
        if (A.domMutations) A.domMutations.forEach((B) => {
            Q.push(UAQ.default.declarative(B).revert)
        });
        return () => {
            Q.forEach((B) => B())
        }
    }
    async refreshStickyBuckets(A) {
        if (this._options.stickyBucketService) {
            let Q = this._getEvalContext(),
                B = await EAQ(Q, this._options.stickyBucketService, A);
            this._options.stickyBucketAssignmentDocs = B
        }
    }
    generateStickyBucketAssignmentDocsSync(A, Q) {
        if (!("getAllAssignmentsSync" in A)) {
            console.error("generating StickyBucketAssignmentDocs docs requires StickyBucketServiceSync");
            return
        }
        let B = this._getEvalContext(),
            G = pU1(B, Q);
        return A.getAllAssignmentsSync(G)
    }
    inDevMode() {
        return !!this._options.enableDevMode
    }
}
