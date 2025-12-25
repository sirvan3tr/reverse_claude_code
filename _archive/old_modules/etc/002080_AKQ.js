var AKQ = U((Bl) => {
    var aWQ = Bl && Bl.__awaiter || function(A, Q, B, G) {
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
    Object.defineProperty(Bl, "__esModule", {
        value: !0
    });
    Bl._isDomainFailure = Bl.NetworkFallbackResolver = void 0;
    var Lv4 = nWQ(),
        Ov4 = B7A(),
        Mv4 = jE(),
        wM1 = $h(),
        oWQ = 604800000,
        Rv4 = 14400000;
    class sWQ {
        constructor(A) {
            var Q;
            this._fallbackInfo = null, this._errorBoundary = null, this._dnsQueryCooldowns = {}, this._networkOverrideFunc = (Q = A.networkConfig) === null || Q === void 0 ? void 0 : Q.networkOverrideFunc
        }
        setErrorBoundary(A) {
            this._errorBoundary = A
        }
        tryBumpExpiryTime(A, Q) {
            var B;
            let G = (B = this._fallbackInfo) === null || B === void 0 ? void 0 : B[Q.endpoint];
            if (!G) return;
            G.expiryTime = Date.now() + oWQ, UM1(A, Object.assign(Object.assign({}, this._fallbackInfo), {
                [Q.endpoint]: G
            }))
        }
        getActiveFallbackUrl(A, Q) {
            var B, G;
            let Z = this._fallbackInfo;
            if (Z == null) Z = (B = _v4(A)) !== null && B !== void 0 ? B : {}, this._fallbackInfo = Z;
            let Y = Z[Q.endpoint];
            if (!Y || Date.now() > ((G = Y.expiryTime) !== null && G !== void 0 ? G : 0)) return delete Z[Q.endpoint], this._fallbackInfo = Z, UM1(A, this._fallbackInfo), null;
            if (Y.url) return Y.url;
            return null
        }
        getFallbackFromProvided(A) {
            let Q = rWQ(A);
            if (Q) return A.replace(Q, "");
            return null
        }
        tryFetchUpdatedFallbackInfo(A, Q, B, G) {
            var Z, Y;
            return aWQ(this, void 0, void 0, function*() {
                try {
                    if (!tWQ(B, G)) return !1;
                    let X = Q.customUrl == null && Q.fallbackUrls == null ? yield this._tryFetchFallbackUrlsFromNetwork(Q): Q.fallbackUrls, I = this._pickNewFallbackUrl((Z = this._fallbackInfo) === null || Z === void 0 ? void 0 : Z[Q.endpoint], X);
                    if (!I) return !1;
                    return this._updateFallbackInfoWithNewUrl(A, Q.endpoint, I), !0
                } catch (J) {
                    return (Y = this._errorBoundary) === null || Y === void 0 || Y.logError("tryFetchUpdatedFallbackInfo", J), !1
                }
            })
        }
        _updateFallbackInfoWithNewUrl(A, Q, B) {
            var G, Z, Y;
            let J = {
                    url: B,
                    expiryTime: Date.now() + oWQ,
                    previous: []
                },
                X = (G = this._fallbackInfo) === null || G === void 0 ? void 0 : G[Q];
            if (X) J.previous.push(...X.previous);
            if (J.previous.length > 10) J.previous = [];
            let I = (Y = (Z = this._fallbackInfo) === null || Z === void 0 ? void 0 : Z[Q]) === null || Y === void 0 ? void 0 : Y.url;
            if (I != null) J.previous.push(I);
            this._fallbackInfo = Object.assign(Object.assign({}, this._fallbackInfo), {
                [Q]: J
            }), UM1(A, this._fallbackInfo)
        }
        _tryFetchFallbackUrlsFromNetwork(A) {
            var Q;
            return aWQ(this, void 0, void 0, function*() {
                let B = this._dnsQueryCooldowns[A.endpoint];
                if (B && Date.now() < B) return null;
                this._dnsQueryCooldowns[A.endpoint] = Date.now() + Rv4;
                let G = [],
                    Z = yield(0, Lv4._fetchTxtRecords)((Q = this._networkOverrideFunc) !== null && Q !== void 0 ? Q : fetch), Y = rWQ(A.defaultUrl);
                for (let J of Z) {
                    if (!J.startsWith(A.endpointDnsKey + "=")) continue;
                    let X = J.split("=");
                    if (X.length > 1) {
                        let I = X[1];
                        if (I.endsWith("/")) I = I.slice(0, -1);
                        G.push(`https://${I}${Y}`)
                    }
                }
                return G
            })
        }
        _pickNewFallbackUrl(A, Q) {
            var B;
            if (Q == null) return null;
            let G = new Set((B = A === null || A === void 0 ? void 0 : A.previous) !== null && B !== void 0 ? B : []),
                Z = A === null || A === void 0 ? void 0 : A.url,
                Y = null;
            for (let J of Q) {
                let X = J.endsWith("/") ? J.slice(0, -1) : J;
                if (!G.has(J) && X !== Z) {
                    Y = X;
                    break
                }
            }
            return Y
        }
    }
    Bl.NetworkFallbackResolver = sWQ;

    function tWQ(A, Q) {
        var B;
        let G = (B = A === null || A === void 0 ? void 0 : A.toLowerCase()) !== null && B !== void 0 ? B : "";
        return Q || G.includes("uncaught exception") || G.includes("failed to fetch") || G.includes("networkerror when attempting to fetch resource")
    }
    Bl._isDomainFailure = tWQ;

    function eWQ(A) {
        return `statsig.network_fallback.${(0,Ov4._DJB2)(A)}`
    }

    function UM1(A, Q) {
        let B = eWQ(A);
        if (!Q || Object.keys(Q).length === 0) {
            wM1.Storage.removeItem(B);
            return
        }
        wM1.Storage.setItem(B, JSON.stringify(Q))
    }

    function _v4(A) {
        let Q = eWQ(A),
            B = wM1.Storage.getItem(Q);
        if (!B) return null;
        try {
            return JSON.parse(B)
        } catch (G) {
            return Mv4.Log.error("Failed to parse FallbackInfo"), null
        }
    }

    function rWQ(A) {
        try {
            return new URL(A).pathname
        } catch (Q) {
            return null
        }
    }
});
