var HI0 = U((NE2) => {
    Object.defineProperty(NE2, "__esModule", {
        value: !0
    });
    NE2.Client = void 0;
    var ik = XE2(),
        L$5 = DI0(),
        O$5 = O$(),
        no = E3(),
        EVA = JD(),
        GZ1 = KI0(),
        pP = Symbol(),
        zVA = Symbol(),
        CVA = Symbol(),
        cm = Symbol();

    function VI0(A) {
        return typeof A === "function"
    }

    function $VA(A) {
        var Q;
        return ((Q = A.stack) === null || Q === void 0 ? void 0 : Q.split(`
`).slice(1).join(`
`)) || "no stack trace available"
    }
    class qE2 {
        constructor(A, Q, B = {}) {
            var G, Z;
            if (B = Object.assign({}, B), this[zVA] = (G = B.interceptors) !== null && G !== void 0 ? G : [], delete B.interceptors, this[CVA] = (Z = B.interceptor_providers) !== null && Z !== void 0 ? Z : [], delete B.interceptor_providers, this[zVA].length > 0 && this[CVA].length > 0) throw Error("Both interceptors and interceptor_providers were passed as options to the client constructor. Only one of these is allowed.");
            if (this[cm] = B.callInvocationTransformer, delete B.callInvocationTransformer, B.channelOverride) this[pP] = B.channelOverride;
            else if (B.channelFactoryOverride) {
                let Y = B.channelFactoryOverride;
                delete B.channelFactoryOverride, this[pP] = Y(A, Q, B)
            } else this[pP] = new L$5.ChannelImplementation(A, Q, B)
        }
        close() {
            this[pP].close()
        }
        getChannel() {
            return this[pP]
        }
        waitForReady(A, Q) {
            let B = (G) => {
                if (G) {
                    Q(Error("Failed to connect before the deadline"));
                    return
                }
                let Z;
                try {
                    Z = this[pP].getConnectivityState(!0)
                } catch (Y) {
                    Q(Error("The channel has been closed"));
                    return
                }
                if (Z === O$5.ConnectivityState.READY) Q();
                else try {
                    this[pP].watchConnectivityState(Z, A, B)
                } catch (Y) {
                    Q(Error("The channel has been closed"))
                }
            };
            setImmediate(B)
        }
        checkOptionalUnaryResponseArguments(A, Q, B) {
            if (VI0(A)) return {
                metadata: new EVA.Metadata,
                options: {},
                callback: A
            };
            else if (VI0(Q))
                if (A instanceof EVA.Metadata) return {
                    metadata: A,
                    options: {},
                    callback: Q
                };
                else return {
                    metadata: new EVA.Metadata,
                    options: A,
                    callback: Q
                };
            else {
                if (!(A instanceof EVA.Metadata && Q instanceof Object && VI0(B))) throw Error("Incorrect arguments passed");
                return {
                    metadata: A,
                    options: Q,
                    callback: B
                }
            }
        }
        makeUnaryRequest(A, Q, B, G, Z, Y, J) {
            var X, I;
            let W = this.checkOptionalUnaryResponseArguments(Z, Y, J),
                K = {
                    path: A,
                    requestStream: !1,
                    responseStream: !1,
                    requestSerialize: Q,
                    responseDeserialize: B
                },
                V = {
                    argument: G,
                    metadata: W.metadata,
                    call: new ik.ClientUnaryCallImpl,
                    channel: this[pP],
                    methodDefinition: K,
                    callOptions: W.options,
                    callback: W.callback
                };
            if (this[cm]) V = this[cm](V);
            let H = V.call,
                D = {
                    clientInterceptors: this[zVA],
                    clientInterceptorProviders: this[CVA],
                    callInterceptors: (X = V.callOptions.interceptors) !== null && X !== void 0 ? X : [],
                    callInterceptorProviders: (I = V.callOptions.interceptor_providers) !== null && I !== void 0 ? I : []
                },
                F = (0, GZ1.getInterceptingCall)(D, V.methodDefinition, V.callOptions, V.channel);
            H.call = F;
            let E = null,
                z = !1,
                $ = Error();
            return F.start(V.metadata, {
                onReceiveMetadata: (L) => {
                    H.emit("metadata", L)
                },
                onReceiveMessage(L) {
                    if (E !== null) F.cancelWithStatus(no.Status.UNIMPLEMENTED, "Too many responses received");
                    E = L
                },
                onReceiveStatus(L) {
                    if (z) return;
                    if (z = !0, L.code === no.Status.OK)
                        if (E === null) {
                            let N = $VA($);
                            V.callback((0, ik.callErrorFromStatus)({
                                code: no.Status.UNIMPLEMENTED,
                                details: "No message received",
                                metadata: L.metadata
                            }, N))
                        } else V.callback(null, E);
                    else {
                        let N = $VA($);
                        V.callback((0, ik.callErrorFromStatus)(L, N))
                    }
                    $ = null, H.emit("status", L)
                }
            }), F.sendMessage(G), F.halfClose(), H
        }
        makeClientStreamRequest(A, Q, B, G, Z, Y) {
            var J, X;
            let I = this.checkOptionalUnaryResponseArguments(G, Z, Y),
                W = {
                    path: A,
                    requestStream: !0,
                    responseStream: !1,
                    requestSerialize: Q,
                    responseDeserialize: B
                },
                K = {
                    metadata: I.metadata,
                    call: new ik.ClientWritableStreamImpl(Q),
                    channel: this[pP],
                    methodDefinition: W,
                    callOptions: I.options,
                    callback: I.callback
                };
            if (this[cm]) K = this[cm](K);
            let V = K.call,
                H = {
                    clientInterceptors: this[zVA],
                    clientInterceptorProviders: this[CVA],
                    callInterceptors: (J = K.callOptions.interceptors) !== null && J !== void 0 ? J : [],
                    callInterceptorProviders: (X = K.callOptions.interceptor_providers) !== null && X !== void 0 ? X : []
                },
                D = (0, GZ1.getInterceptingCall)(H, K.methodDefinition, K.callOptions, K.channel);
            V.call = D;
            let F = null,
                E = !1,
                z = Error();
            return D.start(K.metadata, {
                onReceiveMetadata: ($) => {
                    V.emit("metadata", $)
                },
                onReceiveMessage($) {
                    if (F !== null) D.cancelWithStatus(no.Status.UNIMPLEMENTED, "Too many responses received");
                    F = $, D.startRead()
                },
                onReceiveStatus($) {
                    if (E) return;
                    if (E = !0, $.code === no.Status.OK)
                        if (F === null) {
                            let L = $VA(z);
                            K.callback((0, ik.callErrorFromStatus)({
                                code: no.Status.UNIMPLEMENTED,
                                details: "No message received",
                                metadata: $.metadata
                            }, L))
                        } else K.callback(null, F);
                    else {
                        let L = $VA(z);
                        K.callback((0, ik.callErrorFromStatus)($, L))
                    }
                    z = null, V.emit("status", $)
                }
            }), V
        }
        checkMetadataAndOptions(A, Q) {
            let B, G;
            if (A instanceof EVA.Metadata)
                if (B = A, Q) G = Q;
                else G = {};
            else {
                if (A) G = A;
                else G = {};
                B = new EVA.Metadata
            }
            return {
                metadata: B,
                options: G
            }
        }
        makeServerStreamRequest(A, Q, B, G, Z, Y) {
            var J, X;
            let I = this.checkMetadataAndOptions(Z, Y),
                W = {
                    path: A,
                    requestStream: !1,
                    responseStream: !0,
                    requestSerialize: Q,
                    responseDeserialize: B
                },
                K = {
                    argument: G,
                    metadata: I.metadata,
                    call: new ik.ClientReadableStreamImpl(B),
                    channel: this[pP],
                    methodDefinition: W,
                    callOptions: I.options
                };
            if (this[cm]) K = this[cm](K);
            let V = K.call,
                H = {
                    clientInterceptors: this[zVA],
                    clientInterceptorProviders: this[CVA],
                    callInterceptors: (J = K.callOptions.interceptors) !== null && J !== void 0 ? J : [],
                    callInterceptorProviders: (X = K.callOptions.interceptor_providers) !== null && X !== void 0 ? X : []
                },
                D = (0, GZ1.getInterceptingCall)(H, K.methodDefinition, K.callOptions, K.channel);
            V.call = D;
            let F = !1,
                E = Error();
            return D.start(K.metadata, {
                onReceiveMetadata(z) {
                    V.emit("metadata", z)
                },
                onReceiveMessage(z) {
                    V.push(z)
                },
                onReceiveStatus(z) {
                    if (F) return;
                    if (F = !0, V.push(null), z.code !== no.Status.OK) {
                        let $ = $VA(E);
                        V.emit("error", (0, ik.callErrorFromStatus)(z, $))
                    }
                    E = null, V.emit("status", z)
                }
            }), D.sendMessage(G), D.halfClose(), V
        }
        makeBidiStreamRequest(A, Q, B, G, Z) {
            var Y, J;
            let X = this.checkMetadataAndOptions(G, Z),
                I = {
                    path: A,
                    requestStream: !0,
                    responseStream: !0,
                    requestSerialize: Q,
                    responseDeserialize: B
                },
                W = {
                    metadata: X.metadata,
                    call: new ik.ClientDuplexStreamImpl(Q, B),
                    channel: this[pP],
                    methodDefinition: I,
                    callOptions: X.options
                };
            if (this[cm]) W = this[cm](W);
            let K = W.call,
                V = {
                    clientInterceptors: this[zVA],
                    clientInterceptorProviders: this[CVA],
                    callInterceptors: (Y = W.callOptions.interceptors) !== null && Y !== void 0 ? Y : [],
                    callInterceptorProviders: (J = W.callOptions.interceptor_providers) !== null && J !== void 0 ? J : []
                },
                H = (0, GZ1.getInterceptingCall)(V, W.methodDefinition, W.callOptions, W.channel);
            K.call = H;
            let D = !1,
                F = Error();
            return H.start(W.metadata, {
                onReceiveMetadata(E) {
                    K.emit("metadata", E)
                },
                onReceiveMessage(E) {
                    K.push(E)
                },
                onReceiveStatus(E) {
                    if (D) return;
                    if (D = !0, K.push(null), E.code !== no.Status.OK) {
                        let z = $VA(F);
                        K.emit("error", (0, ik.callErrorFromStatus)(E, z))
                    }
                    F = null, K.emit("status", E)
                }
            }), K
        }
    }
    NE2.Client = qE2
});
