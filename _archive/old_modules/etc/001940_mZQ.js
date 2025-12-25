var mZQ = U((uZQ) => {
    var {
        _optionalChain: GI
    } = CQ();
    Object.defineProperty(uZQ, "__esModule", {
        value: !0
    });
    var IO1 = G6(),
        xpA = CQ(),
        cL4 = he(),
        ypA = bZQ();

    function WO1(A) {
        let Q = [],
            B = !1;

        function G(J) {
            if (Q = [], B) return;
            B = !0, A(J)
        }
        Q.push(G);

        function Z(J) {
            Q.push(J)
        }

        function Y(J) {
            let X = Q.pop() || G;
            try {
                X(J)
            } catch (I) {
                G(J)
            }
        }
        return {
            add: Z,
            next: Y
        }
    }
    class fZQ {
        constructor() {
            let {
                Session: A
            } = LA("inspector");
            this._session = new A
        }
        configureAndConnect(A, Q) {
            this._session.connect(), this._session.on("Debugger.paused", (B) => {
                A(B, () => {
                    this._session.post("Debugger.resume")
                })
            }), this._session.post("Debugger.enable"), this._session.post("Debugger.setPauseOnExceptions", {
                state: Q ? "all" : "uncaught"
            })
        }
        setPauseOnExceptions(A) {
            this._session.post("Debugger.setPauseOnExceptions", {
                state: A ? "all" : "uncaught"
            })
        }
        getLocalVariables(A, Q) {
            this._getProperties(A, (B) => {
                let {
                    add: G,
                    next: Z
                } = WO1(Q);
                for (let Y of B)
                    if (GI([Y, "optionalAccess", (J) => J.value, "optionalAccess", (J) => J.objectId]) && GI([Y, "optionalAccess", (J) => J.value, "access", (J) => J.className]) === "Array") {
                        let J = Y.value.objectId;
                        G((X) => this._unrollArray(J, Y.name, X, Z))
                    } else if (GI([Y, "optionalAccess", (J) => J.value, "optionalAccess", (J) => J.objectId]) && GI([Y, "optionalAccess", (J) => J.value, "optionalAccess", (J) => J.className]) === "Object") {
                    let J = Y.value.objectId;
                    G((X) => this._unrollObject(J, Y.name, X, Z))
                } else if (GI([Y, "optionalAccess", (J) => J.value, "optionalAccess", (J) => J.value]) != null || GI([Y, "optionalAccess", (J) => J.value, "optionalAccess", (J) => J.description]) != null) G((J) => this._unrollOther(Y, J, Z));
                Z({})
            })
        }
        _getProperties(A, Q) {
            this._session.post("Runtime.getProperties", {
                objectId: A,
                ownProperties: !0
            }, (B, G) => {
                if (B) Q([]);
                else Q(G.result)
            })
        }
        _unrollArray(A, Q, B, G) {
            this._getProperties(A, (Z) => {
                B[Q] = Z.filter((Y) => Y.name !== "length" && !isNaN(parseInt(Y.name, 10))).sort((Y, J) => parseInt(Y.name, 10) - parseInt(J.name, 10)).map((Y) => GI([Y, "optionalAccess", (J) => J.value, "optionalAccess", (J) => J.value])), G(B)
            })
        }
        _unrollObject(A, Q, B, G) {
            this._getProperties(A, (Z) => {
                B[Q] = Z.map((Y) => [Y.name, GI([Y, "optionalAccess", (J) => J.value, "optionalAccess", (J) => J.value])]).reduce((Y, [J, X]) => {
                    return Y[J] = X, Y
                }, {}), G(B)
            })
        }
        _unrollOther(A, Q, B) {
            if (GI([A, "optionalAccess", (G) => G.value, "optionalAccess", (G) => G.value]) != null) Q[A.name] = A.value.value;
            else if (GI([A, "optionalAccess", (G) => G.value, "optionalAccess", (G) => G.description]) != null && GI([A, "optionalAccess", (G) => G.value, "optionalAccess", (G) => G.type]) !== "function") Q[A.name] = `<${A.value.description}>`;
            B(Q)
        }
    }

    function lL4() {
        try {
            return new fZQ
        } catch (A) {
            return
        }
    }
    var hZQ = "LocalVariables",
        iL4 = (A = {}, Q = lL4()) => {
            let B = new xpA.LRUMap(20),
                G, Z = !1;

            function Y(I, {
                params: {
                    reason: W,
                    data: K,
                    callFrames: V
                }
            }, H) {
                if (W !== "exception" && W !== "promiseRejection") {
                    H();
                    return
                }
                GI([G, "optionalCall", (z) => z()]);
                let D = ypA.hashFromStack(I, GI([K, "optionalAccess", (z) => z.description]));
                if (D == null) {
                    H();
                    return
                }
                let {
                    add: F,
                    next: E
                } = WO1((z) => {
                    B.set(D, z), H()
                });
                for (let z = 0; z < Math.min(V.length, 5); z++) {
                    let {
                        scopeChain: $,
                        functionName: L,
                        this: N
                    } = V[z], M = $.find((j) => j.type === "local"), R = N.className === "global" || !N.className ? L : `${N.className}.${L}`;
                    if (GI([M, "optionalAccess", (j) => j.object, "access", (j) => j.objectId]) === void 0) F((j) => {
                        j[z] = {
                            function: R
                        }, E(j)
                    });
                    else {
                        let j = M.object.objectId;
                        F((P) => GI([Q, "optionalAccess", (b) => b.getLocalVariables, "call", (b) => b(j, (S) => {
                            P[z] = {
                                function: R,
                                vars: S
                            }, E(P)
                        })]))
                    }
                }
                E([])
            }

            function J(I) {
                let W = ypA.hashFrames(GI([I, "optionalAccess", (H) => H.stacktrace, "optionalAccess", (H) => H.frames]));
                if (W === void 0) return;
                let K = B.remove(W);
                if (K === void 0) return;
                let V = (GI([I, "access", (H) => H.stacktrace, "optionalAccess", (H) => H.frames]) || []).filter((H) => H.function !== "new Promise");
                for (let H = 0; H < V.length; H++) {
                    let D = V.length - H - 1;
                    if (!V[D] || !K[H]) break;
                    if (K[H].vars === void 0 || V[D].in_app === !1 || !ypA.functionNamesMatch(V[D].function, K[H].function)) continue;
                    V[D].vars = K[H].vars
                }
            }

            function X(I) {
                for (let W of GI([I, "optionalAccess", (K) => K.exception, "optionalAccess", (K) => K.values]) || []) J(W);
                return I
            }
            return {
                name: hZQ,
                setupOnce() {
                    let I = IO1.getClient(),
                        W = GI([I, "optionalAccess", (K) => K.getOptions, "call", (K) => K()]);
                    if (Q && GI([W, "optionalAccess", (K) => K.includeLocalVariables])) {
                        if (cL4.NODE_VERSION.major < 18) {
                            xpA.logger.log("The `LocalVariables` integration is only supported on Node >= v18.");
                            return
                        }
                        let V = A.captureAllExceptions !== !1;
                        if (Q.configureAndConnect((H, D) => Y(W.stackParser, H, D), V), V) {
                            let H = A.maxExceptionsPerSecond || 50;
                            G = ypA.createRateLimiter(H, () => {
                                xpA.logger.log("Local variables rate-limit lifted."), GI([Q, "optionalAccess", (D) => D.setPauseOnExceptions, "call", (D) => D(!0)])
                            }, (D) => {
                                xpA.logger.log(`Local variables rate-limit exceeded. Disabling capturing of caught exceptions for ${D} seconds.`), GI([Q, "optionalAccess", (F) => F.setPauseOnExceptions, "call", (F) => F(!1)])
                            })
                        }
                        Z = !0
                    }
                },
                processEvent(I) {
                    if (Z) return X(I);
                    return I
                },
                _getCachedFramesCount() {
                    return B.size
                },
                _getFirstCachedFrame() {
                    return B.values()[0]
                }
            }
        },
        gZQ = IO1.defineIntegration(iL4),
        nL4 = IO1.convertIntegrationFnToClass(hZQ, gZQ);
    uZQ.LocalVariablesSync = nL4;
    uZQ.createCallbackList = WO1;
    uZQ.localVariablesSyncIntegration = gZQ
});
