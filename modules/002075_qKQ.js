var qKQ = U((K7A) => {
    var W7A = K7A && K7A.__awaiter || function(A, Q, B, G) {
        function Z(Y) {
            return Y instanceof B ? Y : new B(function(J) {
                J(Y)
            })
        }
        return new(B || (B = Promise))(function(Y, J) {
            function X(K) {
                try {
                    W(G.next(K))
                } catch (V) {
                    J(V)
                }
            }

            function I(K) {
                try {
                    W(G.throw(K))
                } catch (V) {
                    J(V)
                }
            }

            function W(K) {
                K.done ? Y(K.value) : Z(K.value).then(X, I)
            }
            W((G = G.apply(A, Q || [])).next())
        })
    };
    Object.defineProperty(K7A, "__esModule", {
        value: !0
    });
    K7A.NetworkCore = void 0;
    oe();
    var DKQ = oe(),
        OM1 = EcA(),
        te = jE(),
        qj = Q$A(),
        hv4 = AKQ(),
        gv4 = qM1(),
        zKQ = vcA(),
        uv4 = re(),
        CKQ = bcA(),
        mv4 = PcA(),
        dv4 = LM1(),
        $KQ = Y$A(),
        pv4 = RcA(),
        cv4 = 1e4,
        lv4 = 500,
        iv4 = 30000,
        nv4 = 1000,
        UKQ = 50,
        av4 = UKQ / nv4,
        ov4 = new Set([408, 500, 502, 503, 504, 522, 524, 599]);
    class wKQ {
        constructor(A, Q) {
            if (this._emitter = Q, this._errorBoundary = null, this._timeout = cv4, this._netConfig = {}, this._options = {}, this._leakyBucket = {}, this._lastUsedInitUrl = null, A) this._options = A;
            if (this._options.networkConfig) this._netConfig = this._options.networkConfig;
            if (this._netConfig.networkTimeoutMs) this._timeout = this._netConfig.networkTimeoutMs;
            this._fallbackResolver = new hv4.NetworkFallbackResolver(this._options)
        }
        setErrorBoundary(A) {
            this._errorBoundary = A, this._errorBoundary.wrap(this), this._errorBoundary.wrap(this._fallbackResolver), this._fallbackResolver.setErrorBoundary(A)
        }
        isBeaconSupported() {
            return typeof navigator < "u" && typeof navigator.sendBeacon === "function"
        }
        getLastUsedInitUrlAndReset() {
            let A = this._lastUsedInitUrl;
            return this._lastUsedInitUrl = null, A
        }
        beacon(A) {
            return W7A(this, void 0, void 0, function*() {
                if (!FKQ(A)) return !1;
                let Q = this._getInternalRequestArgs("POST", A);
                yield this._tryToCompressBody(Q);
                let B = yield this._getPopulatedURL(Q), G = navigator;
                return G.sendBeacon.bind(G)(B, Q.body)
            })
        }
        post(A) {
            return W7A(this, void 0, void 0, function*() {
                let Q = this._getInternalRequestArgs("POST", A);
                return this._tryEncodeBody(Q), yield this._tryToCompressBody(Q), this._sendRequest(Q)
            })
        }
        get(A) {
            let Q = this._getInternalRequestArgs("GET", A);
            return this._sendRequest(Q)
        }
        _sendRequest(A) {
            var Q, B, G, Z;
            return W7A(this, void 0, void 0, function*() {
                if (!FKQ(A)) return null;
                if (this._netConfig.preventAllNetworkTraffic) return null;
                let {
                    method: Y,
                    body: J,
                    retries: X,
                    attempt: I
                } = A, W = A.urlConfig.endpoint;
                if (this._isRateLimited(W)) return te.Log.warn(`Request to ${W} was blocked because you are making requests too frequently.`), null;
                let K = I !== null && I !== void 0 ? I : 1,
                    V = typeof AbortController < "u" ? new AbortController : null,
                    H = setTimeout(() => {
                        V === null || V === void 0 || V.abort(`Timeout of ${this._timeout}ms expired.`)
                    }, this._timeout),
                    D = yield this._getPopulatedURL(A), F = null, E = (0, pv4._isUnloading)();
                try {
                    let z = {
                        method: Y,
                        body: J,
                        headers: Object.assign({}, A.headers),
                        signal: V === null || V === void 0 ? void 0 : V.signal,
                        priority: A.priority,
                        keepalive: E
                    };
                    ev4(A, K);
                    let $ = this._leakyBucket[W];
                    if ($) $.lastRequestTime = Date.now(), this._leakyBucket[W] = $;
                    if (F = yield((Q = this._netConfig.networkOverrideFunc) !== null && Q !== void 0 ? Q : fetch)(D, z), clearTimeout(H), !F.ok) {
                        let M = yield F.text().catch(() => "No Text"), R = Error(`NetworkError: ${D} ${M}`);
                        throw R.name = "NetworkError", R
                    }
                    let N = yield F.text();
                    return EKQ(A, F, K, N), this._fallbackResolver.tryBumpExpiryTime(A.sdkKey, A.urlConfig), {
                        body: N,
                        code: F.status
                    }
                } catch (z) {
                    let $ = sv4(V, z),
                        L = tv4(V);
                    if (EKQ(A, F, K, "", z), yield this._fallbackResolver.tryFetchUpdatedFallbackInfo(A.sdkKey, A.urlConfig, $, L)) A.fallbackUrl = this._fallbackResolver.getActiveFallbackUrl(A.sdkKey, A.urlConfig);
                    if (!X || K > X || !ov4.has((B = F === null || F === void 0 ? void 0 : F.status) !== null && B !== void 0 ? B : 500)) {
                        (G = this._emitter) === null || G === void 0 || G.call(this, {
                            name: "error",
                            error: z,
                            tag: dv4.ErrorTag.NetworkError,
                            requestArgs: A
                        });
                        let M = `A networking error occurred during ${Y} request to ${D}.`;
                        return te.Log.error(M, $, z), (Z = this._errorBoundary) === null || Z === void 0 || Z.attachErrorIfNoneExists(M), null
                    }
                    return yield Ak4(K), this._sendRequest(Object.assign(Object.assign({}, A), {
                        retries: X,
                        attempt: K + 1
                    }))
                }
            })
        }
        _isRateLimited(A) {
            var Q;
            let B = Date.now(),
                G = (Q = this._leakyBucket[A]) !== null && Q !== void 0 ? Q : {
                    count: 0,
                    lastRequestTime: B
                },
                Z = B - G.lastRequestTime,
                Y = Math.floor(Z * av4);
            if (G.count = Math.max(0, G.count - Y), G.count >= UKQ) return !0;
            return G.count += 1, G.lastRequestTime = B, this._leakyBucket[A] = G, !1
        }
        _getPopulatedURL(A) {
            var Q;
            return W7A(this, void 0, void 0, function*() {
                let B = (Q = A.fallbackUrl) !== null && Q !== void 0 ? Q : A.urlConfig.getUrl();
                if (A.urlConfig.endpoint === qj.Endpoint._initialize || A.urlConfig.endpoint === qj.Endpoint._download_config_specs) this._lastUsedInitUrl = B;
                let G = Object.assign({
                        [qj.NetworkParam.SdkKey]: A.sdkKey,
                        [qj.NetworkParam.SdkType]: zKQ.SDKType._get(A.sdkKey),
                        [qj.NetworkParam.SdkVersion]: $KQ.SDK_VERSION,
                        [qj.NetworkParam.Time]: String(Date.now()),
                        [qj.NetworkParam.SessionID]: CKQ.SessionID.get(A.sdkKey)
                    }, A.params),
                    Z = Object.keys(G).map((Y) => {
                        return `${encodeURIComponent(Y)}=${encodeURIComponent(G[Y])}`
                    }).join("&");
                return `${B}${Z?`?${Z}`:""}`
            })
        }
        _tryEncodeBody(A) {
            var Q;
            let B = (0, uv4._getWindowSafe)(),
                G = A.body;
            if (!A.isStatsigEncodable || this._options.disableStatsigEncoding || typeof G !== "string" || (0, DKQ._getStatsigGlobalFlag)("no-encode") != null || !(B === null || B === void 0 ? void 0 : B.btoa)) return;
            try {
                A.body = B.btoa(G).split("").reverse().join(""), A.params = Object.assign(Object.assign({}, (Q = A.params) !== null && Q !== void 0 ? Q : {}), {
                    [qj.NetworkParam.StatsigEncoded]: "1"
                })
            } catch (Z) {
                te.Log.warn(`Request encoding failed for ${A.urlConfig.getUrl()}`, Z)
            }
        }
        _tryToCompressBody(A) {
            var Q;
            return W7A(this, void 0, void 0, function*() {
                let B = A.body;
                if (!A.isCompressable || this._options.disableCompression || typeof B !== "string" || gv4.SDKFlags.get(A.sdkKey, "enable_log_event_compression") !== !0 || (0, DKQ._getStatsigGlobalFlag)("no-compress") != null || typeof CompressionStream > "u" || typeof TextEncoder > "u") return;
                try {
                    let G = new TextEncoder().encode(B),
                        Z = new CompressionStream("gzip"),
                        Y = Z.writable.getWriter();
                    Y.write(G).catch(te.Log.error), Y.close().catch(te.Log.error);
                    let J = Z.readable.getReader(),
                        X = [],
                        I;
                    while (!(I = yield J.read()).done) X.push(I.value);
                    let W = X.reduce((H, D) => H + D.length, 0),
                        K = new Uint8Array(W),
                        V = 0;
                    for (let H of X) K.set(H, V), V += H.length;
                    A.body = K, A.params = Object.assign(Object.assign({}, (Q = A.params) !== null && Q !== void 0 ? Q : {}), {
                        [qj.NetworkParam.IsGzipped]: "1"
                    })
                } catch (G) {
                    te.Log.warn(`Request compression failed for ${A.urlConfig.getUrl()}`, G)
                }
            })
        }
        _getInternalRequestArgs(A, Q) {
            let B = this._fallbackResolver.getActiveFallbackUrl(Q.sdkKey, Q.urlConfig),
                G = Object.assign(Object.assign({}, Q), {
                    method: A,
                    fallbackUrl: B
                });
            if ("data" in Q) rv4(G, Q.data);
            return G
        }
    }
    K7A.NetworkCore = wKQ;
    var FKQ = (A) => {
            if (!A.sdkKey) return te.Log.warn("Unable to make request without an SDK key"), !1;
            return !0
        },
        rv4 = (A, Q) => {
            let {
                sdkKey: B,
                fallbackUrl: G
            } = A, Z = mv4.StableID.get(B), Y = CKQ.SessionID.get(B), J = zKQ.SDKType._get(B);
            A.body = JSON.stringify(Object.assign(Object.assign({}, Q), {
                statsigMetadata: Object.assign(Object.assign({}, $KQ.StatsigMetadataProvider.get()), {
                    stableID: Z,
                    sessionID: Y,
                    sdkType: J,
                    fallbackUrl: G
                })
            }))
        };

    function sv4(A, Q) {
        if ((A === null || A === void 0 ? void 0 : A.signal.aborted) && typeof A.signal.reason === "string") return A.signal.reason;
        if (typeof Q === "string") return Q;
        if (Q instanceof Error) return `${Q.name}: ${Q.message}`;
        return "Unknown Error"
    }

    function tv4(A) {
        return (A === null || A === void 0 ? void 0 : A.signal.aborted) && typeof A.signal.reason === "string" && A.signal.reason.includes("Timeout") || !1
    }

    function ev4(A, Q) {
        if (A.urlConfig.endpoint !== qj.Endpoint._initialize) return;
        OM1.Diagnostics._markInitNetworkReqStart(A.sdkKey, {
            attempt: Q
        })
    }

    function EKQ(A, Q, B, G, Z) {
        if (A.urlConfig.endpoint !== qj.Endpoint._initialize) return;
        OM1.Diagnostics._markInitNetworkReqEnd(A.sdkKey, OM1.Diagnostics._getDiagnosticsData(Q, B, G, Z))
    }

    function Ak4(A) {
        return W7A(this, void 0, void 0, function*() {
            yield new Promise((Q) => setTimeout(Q, Math.min(lv4 * (A * A), iv4)))
        })
    }
});
