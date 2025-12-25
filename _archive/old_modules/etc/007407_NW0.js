var NW0 = U((C$2) => {
    Object.defineProperty(C$2, "__esModule", {
        value: !0
    });
    C$2.DEFAULT_PORT = void 0;
    C$2.setup = gN5;
    var D$2 = mP(),
        wW0 = LA("dns"),
        xN5 = ZI0(),
        qW0 = E3(),
        TVA = Z9A(),
        yN5 = JD(),
        vN5 = eZ(),
        kN5 = E3(),
        Ar = L$(),
        F$2 = LA("net"),
        bN5 = FVA(),
        E$2 = H$2(),
        fN5 = "dns_resolver";

    function Bb(A) {
        vN5.trace(kN5.LogVerbosity.DEBUG, fN5, A)
    }
    C$2.DEFAULT_PORT = 443;
    var hN5 = 30000;
    class z$2 {
        constructor(A, Q, B) {
            var G, Z, Y;
            if (this.target = A, this.listener = Q, this.pendingLookupPromise = null, this.pendingTxtPromise = null, this.latestLookupResult = null, this.latestServiceConfigResult = null, this.continueResolving = !1, this.isNextResolutionTimerRunning = !1, this.isServiceConfigEnabled = !0, this.returnedIpResult = !1, this.alternativeResolver = new wW0.promises.Resolver, Bb("Resolver constructed for target " + (0, Ar.uriToString)(A)), A.authority) this.alternativeResolver.setServers([A.authority]);
            let J = (0, Ar.splitHostPort)(A.path);
            if (J === null) this.ipResult = null, this.dnsHostname = null, this.port = null;
            else if ((0, F$2.isIPv4)(J.host) || (0, F$2.isIPv6)(J.host)) this.ipResult = [{
                addresses: [{
                    host: J.host,
                    port: (G = J.port) !== null && G !== void 0 ? G : C$2.DEFAULT_PORT
                }]
            }], this.dnsHostname = null, this.port = null;
            else this.ipResult = null, this.dnsHostname = J.host, this.port = (Z = J.port) !== null && Z !== void 0 ? Z : C$2.DEFAULT_PORT;
            if (this.percentage = Math.random() * 100, B["grpc.service_config_disable_resolution"] === 1) this.isServiceConfigEnabled = !1;
            this.defaultResolutionError = {
                code: qW0.Status.UNAVAILABLE,
                details: `Name resolution failed for target ${(0,Ar.uriToString)(this.target)}`,
                metadata: new yN5.Metadata
            };
            let X = {
                initialDelay: B["grpc.initial_reconnect_backoff_ms"],
                maxDelay: B["grpc.max_reconnect_backoff_ms"]
            };
            this.backoff = new bN5.BackoffTimeout(() => {
                if (this.continueResolving) this.startResolutionWithBackoff()
            }, X), this.backoff.unref(), this.minTimeBetweenResolutionsMs = (Y = B["grpc.dns_min_time_between_resolutions_ms"]) !== null && Y !== void 0 ? Y : hN5, this.nextResolutionTimer = setTimeout(() => {}, 0), clearTimeout(this.nextResolutionTimer)
        }
        startResolution() {
            if (this.ipResult !== null) {
                if (!this.returnedIpResult) Bb("Returning IP address for target " + (0, Ar.uriToString)(this.target)), setImmediate(() => {
                    this.listener((0, TVA.statusOrFromValue)(this.ipResult), {}, null, "")
                }), this.returnedIpResult = !0;
                this.backoff.stop(), this.backoff.reset(), this.stopNextResolutionTimer();
                return
            }
            if (this.dnsHostname === null) Bb("Failed to parse DNS address " + (0, Ar.uriToString)(this.target)), setImmediate(() => {
                this.listener((0, TVA.statusOrFromError)({
                    code: qW0.Status.UNAVAILABLE,
                    details: `Failed to parse DNS address ${(0,Ar.uriToString)(this.target)}`
                }), {}, null, "")
            }), this.stopNextResolutionTimer();
            else {
                if (this.pendingLookupPromise !== null) return;
                Bb("Looking up DNS hostname " + this.dnsHostname), this.latestLookupResult = null;
                let A = this.dnsHostname;
                if (this.pendingLookupPromise = this.lookup(A), this.pendingLookupPromise.then((Q) => {
                        if (this.pendingLookupPromise === null) return;
                        this.pendingLookupPromise = null, this.latestLookupResult = (0, TVA.statusOrFromValue)(Q.map((Z) => ({
                            addresses: [Z]
                        })));
                        let B = "[" + Q.map((Z) => Z.host + ":" + Z.port).join(",") + "]";
                        Bb("Resolved addresses for target " + (0, Ar.uriToString)(this.target) + ": " + B);
                        let G = this.listener(this.latestLookupResult, {}, this.latestServiceConfigResult, "");
                        this.handleHealthStatus(G)
                    }, (Q) => {
                        if (this.pendingLookupPromise === null) return;
                        Bb("Resolution error for target " + (0, Ar.uriToString)(this.target) + ": " + Q.message), this.pendingLookupPromise = null, this.stopNextResolutionTimer(), this.listener((0, TVA.statusOrFromError)(this.defaultResolutionError), {}, this.latestServiceConfigResult, "")
                    }), this.isServiceConfigEnabled && this.pendingTxtPromise === null) this.pendingTxtPromise = this.resolveTxt(A), this.pendingTxtPromise.then((Q) => {
                    if (this.pendingTxtPromise === null) return;
                    this.pendingTxtPromise = null;
                    let B;
                    try {
                        if (B = (0, xN5.extractAndSelectServiceConfig)(Q, this.percentage), B) this.latestServiceConfigResult = (0, TVA.statusOrFromValue)(B);
                        else this.latestServiceConfigResult = null
                    } catch (G) {
                        this.latestServiceConfigResult = (0, TVA.statusOrFromError)({
                            code: qW0.Status.UNAVAILABLE,
                            details: `Parsing service config failed with error ${G.message}`
                        })
                    }
                    if (this.latestLookupResult !== null) this.listener(this.latestLookupResult, {}, this.latestServiceConfigResult, "")
                }, (Q) => {})
            }
        }
        handleHealthStatus(A) {
            if (A) this.backoff.stop(), this.backoff.reset();
            else this.continueResolving = !0
        }
        async lookup(A) {
            if (E$2.GRPC_NODE_USE_ALTERNATIVE_RESOLVER) {
                Bb("Using alternative DNS resolver.");
                let B = await Promise.allSettled([this.alternativeResolver.resolve4(A), this.alternativeResolver.resolve6(A)]);
                if (B.every((G) => G.status === "rejected")) throw Error(B[0].reason);
                return B.reduce((G, Z) => {
                    return Z.status === "fulfilled" ? [...G, ...Z.value] : G
                }, []).map((G) => ({
                    host: G,
                    port: +this.port
                }))
            }
            return (await wW0.promises.lookup(A, {
                all: !0
            })).map((B) => ({
                host: B.address,
                port: +this.port
            }))
        }
        async resolveTxt(A) {
            if (E$2.GRPC_NODE_USE_ALTERNATIVE_RESOLVER) return Bb("Using alternative DNS resolver."), this.alternativeResolver.resolveTxt(A);
            return wW0.promises.resolveTxt(A)
        }
        startNextResolutionTimer() {
            var A, Q;
            clearTimeout(this.nextResolutionTimer), this.nextResolutionTimer = setTimeout(() => {
                if (this.stopNextResolutionTimer(), this.continueResolving) this.startResolutionWithBackoff()
            }, this.minTimeBetweenResolutionsMs), (Q = (A = this.nextResolutionTimer).unref) === null || Q === void 0 || Q.call(A), this.isNextResolutionTimerRunning = !0
        }
        stopNextResolutionTimer() {
            clearTimeout(this.nextResolutionTimer), this.isNextResolutionTimerRunning = !1
        }
        startResolutionWithBackoff() {
            if (this.pendingLookupPromise === null) this.continueResolving = !1, this.backoff.runOnce(), this.startNextResolutionTimer(), this.startResolution()
        }
        updateResolution() {
            if (this.pendingLookupPromise === null)
                if (this.isNextResolutionTimerRunning || this.backoff.isRunning()) {
                    if (this.isNextResolutionTimerRunning) Bb('resolution update delayed by "min time between resolutions" rate limit');
                    else Bb("resolution update delayed by backoff timer until " + this.backoff.getEndTime().toISOString());
                    this.continueResolving = !0
                } else this.startResolutionWithBackoff()
        }
        destroy() {
            this.continueResolving = !1, this.backoff.reset(), this.backoff.stop(), this.stopNextResolutionTimer(), this.pendingLookupPromise = null, this.pendingTxtPromise = null, this.latestLookupResult = null, this.latestServiceConfigResult = null, this.returnedIpResult = !1
        }
        static getDefaultAuthority(A) {
            return A.path
        }
    }

    function gN5() {
        (0, D$2.registerResolver)("dns", z$2), (0, D$2.registerDefaultScheme)("dns")
    }
});
