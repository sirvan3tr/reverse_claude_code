var jM1 = U((J$A) => {
    var tKQ = J$A && J$A.__awaiter || function(A, Q, B, G) {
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
    Object.defineProperty(J$A, "__esModule", {
        value: !0
    });
    var gcA = Gl(),
        vk4 = sKQ();
    class eKQ extends gcA.NetworkCore {
        constructor(A, Q) {
            super(A, Q);
            let B = A === null || A === void 0 ? void 0 : A.networkConfig;
            this._initializeUrlConfig = new gcA.UrlConfiguration(gcA.Endpoint._initialize, B === null || B === void 0 ? void 0 : B.initializeUrl, B === null || B === void 0 ? void 0 : B.api, B === null || B === void 0 ? void 0 : B.initializeFallbackUrls)
        }
        fetchEvaluations(A, Q, B, G, Z) {
            return tKQ(this, void 0, void 0, function*() {
                let Y = Q ? (0, gcA._typedJsonParse)(Q, "has_updates", "InitializeResponse") : null,
                    J = {
                        user: G,
                        hash: "djb2",
                        deltasResponseRequested: !1,
                        full_checksum: null
                    };
                if (Y === null || Y === void 0 ? void 0 : Y.has_updates) J = Object.assign(Object.assign({}, J), {
                    sinceTime: Z ? Y.time : 0,
                    previousDerivedFields: "derived_fields" in Y && Z ? Y.derived_fields : {},
                    deltasResponseRequested: !0,
                    full_checksum: Y.full_checksum
                });
                return this._fetchEvaluations(A, Y, J, B)
            })
        }
        _fetchEvaluations(A, Q, B, G) {
            var Z, Y;
            return tKQ(this, void 0, void 0, function*() {
                let J = yield this.post({
                    sdkKey: A,
                    urlConfig: this._initializeUrlConfig,
                    data: B,
                    retries: 2,
                    isStatsigEncodable: !0,
                    priority: G
                });
                if ((J === null || J === void 0 ? void 0 : J.code) === 204) return '{"has_updates": false}';
                if ((J === null || J === void 0 ? void 0 : J.code) !== 200) return (Z = J === null || J === void 0 ? void 0 : J.body) !== null && Z !== void 0 ? Z : null;
                if ((Q === null || Q === void 0 ? void 0 : Q.has_updates) !== !0 || ((Y = J.body) === null || Y === void 0 ? void 0 : Y.includes('"is_delta":true')) !== !0 || B.deltasResponseRequested !== !0) return J.body;
                let X = (0, vk4._resolveDeltasResponse)(Q, J.body);
                if (typeof X === "string") return X;
                return this._fetchEvaluations(A, Q, Object.assign(Object.assign(Object.assign({}, B), X), {
                    deltasResponseRequested: !1
                }), G)
            })
        }
    }
    J$A.default = eKQ
});
