var CM1 = U((Uh) => {
    var Jv4 = Uh && Uh.__awaiter || function(A, Q, B, G) {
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
    Object.defineProperty(Uh, "__esModule", {
        value: !0
    });
    Uh.ErrorBoundary = Uh.EXCEPTION_ENDPOINT = void 0;
    var Xv4 = jE(),
        Iv4 = vcA(),
        Wv4 = Y$A();
    Uh.EXCEPTION_ENDPOINT = "https://statsigapi.net/v1/sdk_exception";
    var fWQ = "[Statsig] UnknownError";
    class hWQ {
        constructor(A, Q, B, G) {
            this._sdkKey = A, this._options = Q, this._emitter = B, this._lastSeenError = G, this._seen = new Set
        }
        wrap(A) {
            try {
                let Q = A;
                Vv4(Q).forEach((B) => {
                    let G = Q[B];
                    if ("$EB" in G) return;
                    Q[B] = (...Z) => {
                        return this._capture(B, () => G.apply(A, Z))
                    }, Q[B].$EB = !0
                })
            } catch (Q) {
                this._onError("eb:wrap", Q)
            }
        }
        logError(A, Q) {
            this._onError(A, Q)
        }
        getLastSeenErrorAndReset() {
            let A = this._lastSeenError;
            return this._lastSeenError = void 0, A !== null && A !== void 0 ? A : null
        }
        attachErrorIfNoneExists(A) {
            if (this._lastSeenError) return;
            this._lastSeenError = bWQ(A)
        }
        _capture(A, Q) {
            try {
                let B = Q();
                if (B && B instanceof Promise) return B.catch((G) => this._onError(A, G));
                return B
            } catch (B) {
                return this._onError(A, B), null
            }
        }
        _onError(A, Q) {
            try {
                Xv4.Log.warn(`Caught error in ${A}`, {
                    error: Q
                }), (() => Jv4(this, void 0, void 0, function*() {
                    var G, Z, Y, J, X, I, W;
                    let K = Q ? Q : Error(fWQ),
                        V = K instanceof Error,
                        H = V ? K.name : "No Name",
                        D = bWQ(K);
                    if (this._lastSeenError = D, this._seen.has(H)) return;
                    if (this._seen.add(H), (Z = (G = this._options) === null || G === void 0 ? void 0 : G.networkConfig) === null || Z === void 0 ? void 0 : Z.preventAllNetworkTraffic) {
                        (Y = this._emitter) === null || Y === void 0 || Y.call(this, {
                            name: "error",
                            error: Q,
                            tag: A
                        });
                        return
                    }
                    let F = Iv4.SDKType._get(this._sdkKey),
                        E = Wv4.StatsigMetadataProvider.get(),
                        z = V ? K.stack : Kv4(K),
                        $ = JSON.stringify(Object.assign({
                            tag: A,
                            exception: H,
                            info: z
                        }, Object.assign(Object.assign({}, E), {
                            sdkType: F
                        })));
                    yield((I = (X = (J = this._options) === null || J === void 0 ? void 0 : J.networkConfig) === null || X === void 0 ? void 0 : X.networkOverrideFunc) !== null && I !== void 0 ? I : fetch)(Uh.EXCEPTION_ENDPOINT, {
                        method: "POST",
                        headers: {
                            "STATSIG-API-KEY": this._sdkKey,
                            "STATSIG-SDK-TYPE": String(F),
                            "STATSIG-SDK-VERSION": String(E.sdkVersion),
                            "Content-Type": "application/json"
                        },
                        body: $
                    }), (W = this._emitter) === null || W === void 0 || W.call(this, {
                        name: "error",
                        error: Q,
                        tag: A
                    })
                }))().then(() => {}).catch(() => {})
            } catch (B) {}
        }
    }
    Uh.ErrorBoundary = hWQ;

    function bWQ(A) {
        if (A instanceof Error) return A;
        else if (typeof A === "string") return Error(A);
        else return Error("An unknown error occurred.")
    }

    function Kv4(A) {
        try {
            return JSON.stringify(A)
        } catch (Q) {
            return fWQ
        }
    }

    function Vv4(A) {
        let Q = new Set,
            B = Object.getPrototypeOf(A);
        while (B && B !== Object.prototype) Object.getOwnPropertyNames(B).filter((G) => typeof(B === null || B === void 0 ? void 0 : B[G]) === "function").forEach((G) => Q.add(G)), B = Object.getPrototypeOf(B);
        return Array.from(Q)
    }
});
