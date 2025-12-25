var Jw2 = U((Gr) => {
    var XM5 = Gr && Gr.__runInitializers || function(A, Q, B) {
            var G = arguments.length > 2;
            for (var Z = 0; Z < Q.length; Z++) B = G ? Q[Z].call(A, B) : Q[Z].call(A);
            return G ? B : void 0
        },
        IM5 = Gr && Gr.__esDecorate || function(A, Q, B, G, Z, Y) {
            function J($) {
                if ($ !== void 0 && typeof $ !== "function") throw TypeError("Function expected");
                return $
            }
            var X = G.kind,
                I = X === "getter" ? "get" : X === "setter" ? "set" : "value",
                W = !Q && A ? G.static ? A : A.prototype : null,
                K = Q || (W ? Object.getOwnPropertyDescriptor(W, G.name) : {}),
                V, H = !1;
            for (var D = B.length - 1; D >= 0; D--) {
                var F = {};
                for (var E in G) F[E] = E === "access" ? {} : G[E];
                for (var E in G.access) F.access[E] = G.access[E];
                F.addInitializer = function($) {
                    if (H) throw TypeError("Cannot add initializers after decoration has completed");
                    Y.push(J($ || null))
                };
                var z = (0, B[D])(X === "accessor" ? {
                    get: K.get,
                    set: K.set
                } : K[I], F);
                if (X === "accessor") {
                    if (z === void 0) continue;
                    if (z === null || typeof z !== "object") throw TypeError("Object expected");
                    if (V = J(z.get)) K.get = V;
                    if (V = J(z.set)) K.set = V;
                    if (V = J(z.init)) Z.unshift(V)
                } else if (V = J(z))
                    if (X === "field") Z.unshift(V);
                    else K[I] = V
            }
            if (W) Object.defineProperty(W, G.name, K);
            H = !0
        };
    Object.defineProperty(Gr, "__esModule", {
        value: !0
    });
    Gr.Server = void 0;
    var nw = LA("http2"),
        WM5 = LA("util"),
        NW = E3(),
        fVA = NU2(),
        nW0 = aZ1(),
        Aw2 = mP(),
        bVA = eZ(),
        Br = lw(),
        nP = L$(),
        yV = eo(),
        Qw2 = iW0(),
        kVA = 2147483647,
        aW0 = 2147483647,
        KM5 = 20000,
        Bw2 = 2147483647,
        {
            HTTP2_HEADER_PATH: Gw2
        } = nw.constants,
        VM5 = "server",
        Zw2 = Buffer.from("max_age");

    function Yw2(A) {
        bVA.trace(NW.LogVerbosity.DEBUG, "server_call", A)
    }

    function HM5() {}

    function DM5(A) {
        return function(Q, B) {
            return WM5.deprecate(Q, A)
        }
    }

    function oW0(A) {
        return {
            code: NW.Status.UNIMPLEMENTED,
            details: `The server does not implement the method ${A}`
        }
    }

    function FM5(A, Q) {
        let B = oW0(Q);
        switch (A) {
            case "unary":
                return (G, Z) => {
                    Z(B, null)
                };
            case "clientStream":
                return (G, Z) => {
                    Z(B, null)
                };
            case "serverStream":
                return (G) => {
                    G.emit("error", B)
                };
            case "bidi":
                return (G) => {
                    G.emit("error", B)
                };
            default:
                throw Error(`Invalid handlerType ${A}`)
        }
    }
    var EM5 = (() => {
        var A;
        let Q = [],
            B;
        return A = class {
            constructor(Z) {
                var Y, J, X, I, W, K;
                if (this.boundPorts = (XM5(this, Q), new Map), this.http2Servers = new Map, this.sessionIdleTimeouts = new Map, this.handlers = new Map, this.sessions = new Map, this.started = !1, this.shutdown = !1, this.serverAddressString = "null", this.channelzEnabled = !0, this.options = Z !== null && Z !== void 0 ? Z : {}, this.options["grpc.enable_channelz"] === 0) this.channelzEnabled = !1, this.channelzTrace = new yV.ChannelzTraceStub, this.callTracker = new yV.ChannelzCallTrackerStub, this.listenerChildrenTracker = new yV.ChannelzChildrenTrackerStub, this.sessionChildrenTracker = new yV.ChannelzChildrenTrackerStub;
                else this.channelzTrace = new yV.ChannelzTrace, this.callTracker = new yV.ChannelzCallTracker, this.listenerChildrenTracker = new yV.ChannelzChildrenTracker, this.sessionChildrenTracker = new yV.ChannelzChildrenTracker;
                if (this.channelzRef = (0, yV.registerChannelzServer)("server", () => this.getChannelzInfo(), this.channelzEnabled), this.channelzTrace.addTrace("CT_INFO", "Server created"), this.maxConnectionAgeMs = (Y = this.options["grpc.max_connection_age_ms"]) !== null && Y !== void 0 ? Y : kVA, this.maxConnectionAgeGraceMs = (J = this.options["grpc.max_connection_age_grace_ms"]) !== null && J !== void 0 ? J : kVA, this.keepaliveTimeMs = (X = this.options["grpc.keepalive_time_ms"]) !== null && X !== void 0 ? X : aW0, this.keepaliveTimeoutMs = (I = this.options["grpc.keepalive_timeout_ms"]) !== null && I !== void 0 ? I : KM5, this.sessionIdleTimeout = (W = this.options["grpc.max_connection_idle_ms"]) !== null && W !== void 0 ? W : Bw2, this.commonServerOptions = {
                        maxSendHeaderBlockLength: Number.MAX_SAFE_INTEGER
                    }, "grpc-node.max_session_memory" in this.options) this.commonServerOptions.maxSessionMemory = this.options["grpc-node.max_session_memory"];
                else this.commonServerOptions.maxSessionMemory = Number.MAX_SAFE_INTEGER;
                if ("grpc.max_concurrent_streams" in this.options) this.commonServerOptions.settings = {
                    maxConcurrentStreams: this.options["grpc.max_concurrent_streams"]
                };
                this.interceptors = (K = this.options.interceptors) !== null && K !== void 0 ? K : [], this.trace("Server constructed")
            }
            getChannelzInfo() {
                return {
                    trace: this.channelzTrace,
                    callTracker: this.callTracker,
                    listenerChildren: this.listenerChildrenTracker.getChildLists(),
                    sessionChildren: this.sessionChildrenTracker.getChildLists()
                }
            }
            getChannelzSessionInfo(Z) {
                var Y, J, X;
                let I = this.sessions.get(Z),
                    W = Z.socket,
                    K = W.remoteAddress ? (0, Br.stringToSubchannelAddress)(W.remoteAddress, W.remotePort) : null,
                    V = W.localAddress ? (0, Br.stringToSubchannelAddress)(W.localAddress, W.localPort) : null,
                    H;
                if (Z.encrypted) {
                    let F = W,
                        E = F.getCipher(),
                        z = F.getCertificate(),
                        $ = F.getPeerCertificate();
                    H = {
                        cipherSuiteStandardName: (Y = E.standardName) !== null && Y !== void 0 ? Y : null,
                        cipherSuiteOtherName: E.standardName ? null : E.name,
                        localCertificate: z && "raw" in z ? z.raw : null,
                        remoteCertificate: $ && "raw" in $ ? $.raw : null
                    }
                } else H = null;
                return {
                    remoteAddress: K,
                    localAddress: V,
                    security: H,
                    remoteName: null,
                    streamsStarted: I.streamTracker.callsStarted,
                    streamsSucceeded: I.streamTracker.callsSucceeded,
                    streamsFailed: I.streamTracker.callsFailed,
                    messagesSent: I.messagesSent,
                    messagesReceived: I.messagesReceived,
                    keepAlivesSent: I.keepAlivesSent,
                    lastLocalStreamCreatedTimestamp: null,
                    lastRemoteStreamCreatedTimestamp: I.streamTracker.lastCallStartedTimestamp,
                    lastMessageSentTimestamp: I.lastMessageSentTimestamp,
                    lastMessageReceivedTimestamp: I.lastMessageReceivedTimestamp,
                    localFlowControlWindow: (J = Z.state.localWindowSize) !== null && J !== void 0 ? J : null,
                    remoteFlowControlWindow: (X = Z.state.remoteWindowSize) !== null && X !== void 0 ? X : null
                }
            }
            trace(Z) {
                bVA.trace(NW.LogVerbosity.DEBUG, VM5, "(" + this.channelzRef.id + ") " + Z)
            }
            keepaliveTrace(Z) {
                bVA.trace(NW.LogVerbosity.DEBUG, "keepalive", "(" + this.channelzRef.id + ") " + Z)
            }
            addProtoService() {
                throw Error("Not implemented. Use addService() instead")
            }
            addService(Z, Y) {
                if (Z === null || typeof Z !== "object" || Y === null || typeof Y !== "object") throw Error("addService() requires two objects as arguments");
                let J = Object.keys(Z);
                if (J.length === 0) throw Error("Cannot add an empty service to a server");
                J.forEach((X) => {
                    let I = Z[X],
                        W;
                    if (I.requestStream)
                        if (I.responseStream) W = "bidi";
                        else W = "clientStream";
                    else if (I.responseStream) W = "serverStream";
                    else W = "unary";
                    let K = Y[X],
                        V;
                    if (K === void 0 && typeof I.originalName === "string") K = Y[I.originalName];
                    if (K !== void 0) V = K.bind(Y);
                    else V = FM5(W, X);
                    if (this.register(I.path, V, I.responseSerialize, I.requestDeserialize, W) === !1) throw Error(`Method handler for ${I.path} already provided.`)
                })
            }
            removeService(Z) {
                if (Z === null || typeof Z !== "object") throw Error("removeService() requires object as argument");
                Object.keys(Z).forEach((J) => {
                    let X = Z[J];
                    this.unregister(X.path)
                })
            }
            bind(Z, Y) {
                throw Error("Not implemented. Use bindAsync() instead")
            }
            experimentalRegisterListenerToChannelz(Z) {
                return (0, yV.registerChannelzSocket)((0, Br.subchannelAddressToString)(Z), () => {
                    return {
                        localAddress: Z,
                        remoteAddress: null,
                        security: null,
                        remoteName: null,
                        streamsStarted: 0,
                        streamsSucceeded: 0,
                        streamsFailed: 0,
                        messagesSent: 0,
                        messagesReceived: 0,
                        keepAlivesSent: 0,
                        lastLocalStreamCreatedTimestamp: null,
                        lastRemoteStreamCreatedTimestamp: null,
                        lastMessageSentTimestamp: null,
                        lastMessageReceivedTimestamp: null,
                        localFlowControlWindow: null,
                        remoteFlowControlWindow: null
                    }
                }, this.channelzEnabled)
            }
            experimentalUnregisterListenerFromChannelz(Z) {
                (0, yV.unregisterChannelzRef)(Z)
            }
            createHttp2Server(Z) {
                let Y;
                if (Z._isSecure()) {
                    let J = Z._getConstructorOptions(),
                        X = Z._getSecureContextOptions(),
                        I = Object.assign(Object.assign(Object.assign(Object.assign({}, this.commonServerOptions), J), X), {
                            enableTrace: this.options["grpc-node.tls_enable_trace"] === 1
                        }),
                        W = X !== null;
                    this.trace("Initial credentials valid: " + W), Y = nw.createSecureServer(I), Y.prependListener("connection", (V) => {
                        if (!W) this.trace("Dropped connection from " + JSON.stringify(V.address()) + " due to unloaded credentials"), V.destroy()
                    }), Y.on("secureConnection", (V) => {
                        V.on("error", (H) => {
                            this.trace("An incoming TLS connection closed with error: " + H.message)
                        })
                    });
                    let K = (V) => {
                        if (V) {
                            let H = Y;
                            try {
                                H.setSecureContext(V)
                            } catch (D) {
                                bVA.log(NW.LogVerbosity.ERROR, "Failed to set secure context with error " + D.message), V = null
                            }
                        }
                        W = V !== null, this.trace("Post-update credentials valid: " + W)
                    };
                    Z._addWatcher(K), Y.on("close", () => {
                        Z._removeWatcher(K)
                    })
                } else Y = nw.createServer(this.commonServerOptions);
                return Y.setTimeout(0, HM5), this._setupHandlers(Y, Z._getInterceptors()), Y
            }
            bindOneAddress(Z, Y) {
                this.trace("Attempting to bind " + (0, Br.subchannelAddressToString)(Z));
                let J = this.createHttp2Server(Y.credentials);
                return new Promise((X, I) => {
                    let W = (K) => {
                        this.trace("Failed to bind " + (0, Br.subchannelAddressToString)(Z) + " with error " + K.message), X({
                            port: "port" in Z ? Z.port : 1,
                            error: K.message
                        })
                    };
                    J.once("error", W), J.listen(Z, () => {
                        let K = J.address(),
                            V;
                        if (typeof K === "string") V = {
                            path: K
                        };
                        else V = {
                            host: K.address,
                            port: K.port
                        };
                        let H = this.experimentalRegisterListenerToChannelz(V);
                        this.listenerChildrenTracker.refChild(H), this.http2Servers.set(J, {
                            channelzRef: H,
                            sessions: new Set,
                            ownsChannelzRef: !0
                        }), Y.listeningServers.add(J), this.trace("Successfully bound " + (0, Br.subchannelAddressToString)(V)), X({
                            port: "port" in V ? V.port : 1
                        }), J.removeListener("error", W)
                    })
                })
            }
            async bindManyPorts(Z, Y) {
                if (Z.length === 0) return {
                    count: 0,
                    port: 0,
                    errors: []
                };
                if ((0, Br.isTcpSubchannelAddress)(Z[0]) && Z[0].port === 0) {
                    let J = await this.bindOneAddress(Z[0], Y);
                    if (J.error) {
                        let X = await this.bindManyPorts(Z.slice(1), Y);
                        return Object.assign(Object.assign({}, X), {
                            errors: [J.error, ...X.errors]
                        })
                    } else {
                        let X = Z.slice(1).map((K) => (0, Br.isTcpSubchannelAddress)(K) ? {
                                host: K.host,
                                port: J.port
                            } : K),
                            I = await Promise.all(X.map((K) => this.bindOneAddress(K, Y))),
                            W = [J, ...I];
                        return {
                            count: W.filter((K) => K.error === void 0).length,
                            port: J.port,
                            errors: W.filter((K) => K.error).map((K) => K.error)
                        }
                    }
                } else {
                    let J = await Promise.all(Z.map((X) => this.bindOneAddress(X, Y)));
                    return {
                        count: J.filter((X) => X.error === void 0).length,
                        port: J[0].port,
                        errors: J.filter((X) => X.error).map((X) => X.error)
                    }
                }
            }
            async bindAddressList(Z, Y) {
                let J = await this.bindManyPorts(Z, Y);
                if (J.count > 0) {
                    if (J.count < Z.length) bVA.log(NW.LogVerbosity.INFO, `WARNING Only ${J.count} addresses added out of total ${Z.length} resolved`);
                    return J.port
                } else {
                    let X = `No address added out of total ${Z.length} resolved`;
                    throw bVA.log(NW.LogVerbosity.ERROR, X), Error(`${X} errors: [${J.errors.join(",")}]`)
                }
            }
            resolvePort(Z) {
                return new Promise((Y, J) => {
                    let X = !1,
                        I = (K, V, H, D) => {
                            if (X) return !0;
                            if (X = !0, !K.ok) return J(Error(K.error.details)), !0;
                            let F = [].concat(...K.value.map((E) => E.addresses));
                            if (F.length === 0) return J(Error(`No addresses resolved for port ${Z}`)), !0;
                            return Y(F), !0
                        };
                    (0, Aw2.createResolver)(Z, I, this.options).updateResolution()
                })
            }
            async bindPort(Z, Y) {
                let J = await this.resolvePort(Z);
                if (Y.cancelled) throw this.completeUnbind(Y), Error("bindAsync operation cancelled by unbind call");
                let X = await this.bindAddressList(J, Y);
                if (Y.cancelled) throw this.completeUnbind(Y), Error("bindAsync operation cancelled by unbind call");
                return X
            }
            normalizePort(Z) {
                let Y = (0, nP.parseUri)(Z);
                if (Y === null) throw Error(`Could not parse port "${Z}"`);
                let J = (0, Aw2.mapUriDefaultScheme)(Y);
                if (J === null) throw Error(`Could not get a default scheme for port "${Z}"`);
                return J
            }
            bindAsync(Z, Y, J) {
                if (this.shutdown) throw Error("bindAsync called after shutdown");
                if (typeof Z !== "string") throw TypeError("port must be a string");
                if (Y === null || !(Y instanceof nW0.ServerCredentials)) throw TypeError("creds must be a ServerCredentials object");
                if (typeof J !== "function") throw TypeError("callback must be a function");
                this.trace("bindAsync port=" + Z);
                let X = this.normalizePort(Z),
                    I = (H, D) => {
                        process.nextTick(() => J(H, D))
                    },
                    W = this.boundPorts.get((0, nP.uriToString)(X));
                if (W) {
                    if (!Y._equals(W.credentials)) {
                        I(Error(`${Z} already bound with incompatible credentials`), 0);
                        return
                    }
                    if (W.cancelled = !1, W.completionPromise) W.completionPromise.then((H) => J(null, H), (H) => J(H, 0));
                    else I(null, W.portNumber);
                    return
                }
                W = {
                    mapKey: (0, nP.uriToString)(X),
                    originalUri: X,
                    completionPromise: null,
                    cancelled: !1,
                    portNumber: 0,
                    credentials: Y,
                    listeningServers: new Set
                };
                let K = (0, nP.splitHostPort)(X.path),
                    V = this.bindPort(X, W);
                if (W.completionPromise = V, (K === null || K === void 0 ? void 0 : K.port) === 0) V.then((H) => {
                    let D = {
                        scheme: X.scheme,
                        authority: X.authority,
                        path: (0, nP.combineHostPort)({
                            host: K.host,
                            port: H
                        })
                    };
                    W.mapKey = (0, nP.uriToString)(D), W.completionPromise = null, W.portNumber = H, this.boundPorts.set(W.mapKey, W), J(null, H)
                }, (H) => {
                    J(H, 0)
                });
                else this.boundPorts.set(W.mapKey, W), V.then((H) => {
                    W.completionPromise = null, W.portNumber = H, J(null, H)
                }, (H) => {
                    J(H, 0)
                })
            }
            registerInjectorToChannelz() {
                return (0, yV.registerChannelzSocket)("injector", () => {
                    return {
                        localAddress: null,
                        remoteAddress: null,
                        security: null,
                        remoteName: null,
                        streamsStarted: 0,
                        streamsSucceeded: 0,
                        streamsFailed: 0,
                        messagesSent: 0,
                        messagesReceived: 0,
                        keepAlivesSent: 0,
                        lastLocalStreamCreatedTimestamp: null,
                        lastRemoteStreamCreatedTimestamp: null,
                        lastMessageSentTimestamp: null,
                        lastMessageReceivedTimestamp: null,
                        localFlowControlWindow: null,
                        remoteFlowControlWindow: null
                    }
                }, this.channelzEnabled)
            }
            experimentalCreateConnectionInjectorWithChannelzRef(Z, Y, J = !1) {
                if (Z === null || !(Z instanceof nW0.ServerCredentials)) throw TypeError("creds must be a ServerCredentials object");
                if (this.channelzEnabled) this.listenerChildrenTracker.refChild(Y);
                let X = this.createHttp2Server(Z),
                    I = new Set;
                return this.http2Servers.set(X, {
                    channelzRef: Y,
                    sessions: I,
                    ownsChannelzRef: J
                }), {
                    injectConnection: (W) => {
                        X.emit("connection", W)
                    },
                    drain: (W) => {
                        var K, V;
                        for (let H of I) this.closeSession(H);
                        (V = (K = setTimeout(() => {
                            for (let H of I) H.destroy(nw.constants.NGHTTP2_CANCEL)
                        }, W)).unref) === null || V === void 0 || V.call(K)
                    },
                    destroy: () => {
                        this.closeServer(X);
                        for (let W of I) this.closeSession(W)
                    }
                }
            }
            createConnectionInjector(Z) {
                if (Z === null || !(Z instanceof nW0.ServerCredentials)) throw TypeError("creds must be a ServerCredentials object");
                let Y = this.registerInjectorToChannelz();
                return this.experimentalCreateConnectionInjectorWithChannelzRef(Z, Y, !0)
            }
            closeServer(Z, Y) {
                this.trace("Closing server with address " + JSON.stringify(Z.address()));
                let J = this.http2Servers.get(Z);
                Z.close(() => {
                    if (J && J.ownsChannelzRef) this.listenerChildrenTracker.unrefChild(J.channelzRef), (0, yV.unregisterChannelzRef)(J.channelzRef);
                    this.http2Servers.delete(Z), Y === null || Y === void 0 || Y()
                })
            }
            closeSession(Z, Y) {
                var J;
                this.trace("Closing session initiated by " + ((J = Z.socket) === null || J === void 0 ? void 0 : J.remoteAddress));
                let X = this.sessions.get(Z),
                    I = () => {
                        if (X) this.sessionChildrenTracker.unrefChild(X.ref), (0, yV.unregisterChannelzRef)(X.ref);
                        Y === null || Y === void 0 || Y()
                    };
                if (Z.closed) queueMicrotask(I);
                else Z.close(I)
            }
            completeUnbind(Z) {
                for (let Y of Z.listeningServers) {
                    let J = this.http2Servers.get(Y);
                    if (this.closeServer(Y, () => {
                            Z.listeningServers.delete(Y)
                        }), J)
                        for (let X of J.sessions) this.closeSession(X)
                }
                this.boundPorts.delete(Z.mapKey)
            }
            unbind(Z) {
                this.trace("unbind port=" + Z);
                let Y = this.normalizePort(Z),
                    J = (0, nP.splitHostPort)(Y.path);
                if ((J === null || J === void 0 ? void 0 : J.port) === 0) throw Error("Cannot unbind port 0");
                let X = this.boundPorts.get((0, nP.uriToString)(Y));
                if (X)
                    if (this.trace("unbinding " + X.mapKey + " originally bound as " + (0, nP.uriToString)(X.originalUri)), X.completionPromise) X.cancelled = !0;
                    else this.completeUnbind(X)
            }
            drain(Z, Y) {
                var J, X;
                this.trace("drain port=" + Z + " graceTimeMs=" + Y);
                let I = this.normalizePort(Z),
                    W = (0, nP.splitHostPort)(I.path);
                if ((W === null || W === void 0 ? void 0 : W.port) === 0) throw Error("Cannot drain port 0");
                let K = this.boundPorts.get((0, nP.uriToString)(I));
                if (!K) return;
                let V = new Set;
                for (let H of K.listeningServers) {
                    let D = this.http2Servers.get(H);
                    if (D)
                        for (let F of D.sessions) V.add(F), this.closeSession(F, () => {
                            V.delete(F)
                        })
                }(X = (J = setTimeout(() => {
                    for (let H of V) H.destroy(nw.constants.NGHTTP2_CANCEL)
                }, Y)).unref) === null || X === void 0 || X.call(J)
            }
            forceShutdown() {
                for (let Z of this.boundPorts.values()) Z.cancelled = !0;
                this.boundPorts.clear();
                for (let Z of this.http2Servers.keys()) this.closeServer(Z);
                this.sessions.forEach((Z, Y) => {
                    this.closeSession(Y), Y.destroy(nw.constants.NGHTTP2_CANCEL)
                }), this.sessions.clear(), (0, yV.unregisterChannelzRef)(this.channelzRef), this.shutdown = !0
            }
            register(Z, Y, J, X, I) {
                if (this.handlers.has(Z)) return !1;
                return this.handlers.set(Z, {
                    func: Y,
                    serialize: J,
                    deserialize: X,
                    type: I,
                    path: Z
                }), !0
            }
            unregister(Z) {
                return this.handlers.delete(Z)
            }
            start() {
                if (this.http2Servers.size === 0 || [...this.http2Servers.keys()].every((Z) => !Z.listening)) throw Error("server must be bound in order to start");
                if (this.started === !0) throw Error("server is already started");
                this.started = !0
            }
            tryShutdown(Z) {
                var Y;
                let J = (W) => {
                        (0, yV.unregisterChannelzRef)(this.channelzRef), Z(W)
                    },
                    X = 0;

                function I() {
                    if (X--, X === 0) J()
                }
                this.shutdown = !0;
                for (let [W, K] of this.http2Servers.entries()) {
                    X++;
                    let V = K.channelzRef.name;
                    this.trace("Waiting for server " + V + " to close"), this.closeServer(W, () => {
                        this.trace("Server " + V + " finished closing"), I()
                    });
                    for (let H of K.sessions.keys()) {
                        X++;
                        let D = (Y = H.socket) === null || Y === void 0 ? void 0 : Y.remoteAddress;
                        this.trace("Waiting for session " + D + " to close"), this.closeSession(H, () => {
                            this.trace("Session " + D + " finished closing"), I()
                        })
                    }
                }
                if (X === 0) J()
            }
            addHttp2Port() {
                throw Error("Not yet implemented")
            }
            getChannelzRef() {
                return this.channelzRef
            }
            _verifyContentType(Z, Y) {
                let J = Y[nw.constants.HTTP2_HEADER_CONTENT_TYPE];
                if (typeof J !== "string" || !J.startsWith("application/grpc")) return Z.respond({
                    [nw.constants.HTTP2_HEADER_STATUS]: nw.constants.HTTP_STATUS_UNSUPPORTED_MEDIA_TYPE
                }, {
                    endStream: !0
                }), !1;
                return !0
            }
            _retrieveHandler(Z) {
                Yw2("Received call to method " + Z + " at address " + this.serverAddressString);
                let Y = this.handlers.get(Z);
                if (Y === void 0) return Yw2("No handler registered for method " + Z + ". Sending UNIMPLEMENTED status."), null;
                return Y
            }
            _respondWithError(Z, Y, J = null) {
                var X, I;
                let W = Object.assign({
                    "grpc-status": (X = Z.code) !== null && X !== void 0 ? X : NW.Status.INTERNAL,
                    "grpc-message": Z.details,
                    [nw.constants.HTTP2_HEADER_STATUS]: nw.constants.HTTP_STATUS_OK,
                    [nw.constants.HTTP2_HEADER_CONTENT_TYPE]: "application/grpc+proto"
                }, (I = Z.metadata) === null || I === void 0 ? void 0 : I.toHttp2Headers());
                Y.respond(W, {
                    endStream: !0
                }), this.callTracker.addCallFailed(), J === null || J === void 0 || J.streamTracker.addCallFailed()
            }
            _channelzHandler(Z, Y, J) {
                this.onStreamOpened(Y);
                let X = this.sessions.get(Y.session);
                if (this.callTracker.addCallStarted(), X === null || X === void 0 || X.streamTracker.addCallStarted(), !this._verifyContentType(Y, J)) {
                    this.callTracker.addCallFailed(), X === null || X === void 0 || X.streamTracker.addCallFailed();
                    return
                }
                let I = J[Gw2],
                    W = this._retrieveHandler(I);
                if (!W) {
                    this._respondWithError(oW0(I), Y, X);
                    return
                }
                let K = {
                        addMessageSent: () => {
                            if (X) X.messagesSent += 1, X.lastMessageSentTimestamp = new Date
                        },
                        addMessageReceived: () => {
                            if (X) X.messagesReceived += 1, X.lastMessageReceivedTimestamp = new Date
                        },
                        onCallEnd: (H) => {
                            if (H.code === NW.Status.OK) this.callTracker.addCallSucceeded();
                            else this.callTracker.addCallFailed()
                        },
                        onStreamEnd: (H) => {
                            if (X)
                                if (H) X.streamTracker.addCallSucceeded();
                                else X.streamTracker.addCallFailed()
                        }
                    },
                    V = (0, Qw2.getServerInterceptingCall)([...Z, ...this.interceptors], Y, J, K, W, this.options);
                if (!this._runHandlerForCall(V, W)) this.callTracker.addCallFailed(), X === null || X === void 0 || X.streamTracker.addCallFailed(), V.sendStatus({
                    code: NW.Status.INTERNAL,
                    details: `Unknown handler type: ${W.type}`
                })
            }
            _streamHandler(Z, Y, J) {
                if (this.onStreamOpened(Y), this._verifyContentType(Y, J) !== !0) return;
                let X = J[Gw2],
                    I = this._retrieveHandler(X);
                if (!I) {
                    this._respondWithError(oW0(X), Y, null);
                    return
                }
                let W = (0, Qw2.getServerInterceptingCall)([...Z, ...this.interceptors], Y, J, null, I, this.options);
                if (!this._runHandlerForCall(W, I)) W.sendStatus({
                    code: NW.Status.INTERNAL,
                    details: `Unknown handler type: ${I.type}`
                })
            }
            _runHandlerForCall(Z, Y) {
                let {
                    type: J
                } = Y;
                if (J === "unary") zM5(Z, Y);
                else if (J === "clientStream") CM5(Z, Y);
                else if (J === "serverStream") $M5(Z, Y);
                else if (J === "bidi") UM5(Z, Y);
                else return !1;
                return !0
            }
            _setupHandlers(Z, Y) {
                if (Z === null) return;
                let J = Z.address(),
                    X = "null";
                if (J)
                    if (typeof J === "string") X = J;
                    else X = J.address + ":" + J.port;
                this.serverAddressString = X;
                let I = this.channelzEnabled ? this._channelzHandler : this._streamHandler,
                    W = this.channelzEnabled ? this._channelzSessionHandler(Z) : this._sessionHandler(Z);
                Z.on("stream", I.bind(this, Y)), Z.on("session", W)
            }
            _sessionHandler(Z) {
                return (Y) => {
                    var J, X;
                    (J = this.http2Servers.get(Z)) === null || J === void 0 || J.sessions.add(Y);
                    let I = null,
                        W = null,
                        K = null,
                        V = !1,
                        H = this.enableIdleTimeout(Y);
                    if (this.maxConnectionAgeMs !== kVA) {
                        let $ = this.maxConnectionAgeMs / 10,
                            L = Math.random() * $ * 2 - $;
                        I = setTimeout(() => {
                            var N, M;
                            V = !0, this.trace("Connection dropped by max connection age: " + ((N = Y.socket) === null || N === void 0 ? void 0 : N.remoteAddress));
                            try {
                                Y.goaway(nw.constants.NGHTTP2_NO_ERROR, 2147483647, Zw2)
                            } catch (R) {
                                Y.destroy();
                                return
                            }
                            if (Y.close(), this.maxConnectionAgeGraceMs !== kVA) W = setTimeout(() => {
                                Y.destroy()
                            }, this.maxConnectionAgeGraceMs), (M = W.unref) === null || M === void 0 || M.call(W)
                        }, this.maxConnectionAgeMs + L), (X = I.unref) === null || X === void 0 || X.call(I)
                    }
                    let D = () => {
                            if (K) clearTimeout(K), K = null
                        },
                        F = () => {
                            return !Y.destroyed && this.keepaliveTimeMs < aW0 && this.keepaliveTimeMs > 0
                        },
                        E, z = () => {
                            var $;
                            if (!F()) return;
                            this.keepaliveTrace("Starting keepalive timer for " + this.keepaliveTimeMs + "ms"), K = setTimeout(() => {
                                D(), E()
                            }, this.keepaliveTimeMs), ($ = K.unref) === null || $ === void 0 || $.call(K)
                        };
                    E = () => {
                        var $;
                        if (!F()) return;
                        this.keepaliveTrace("Sending ping with timeout " + this.keepaliveTimeoutMs + "ms");
                        let L = "";
                        try {
                            if (!Y.ping((M, R, j) => {
                                    if (D(), M) this.keepaliveTrace("Ping failed with error: " + M.message), V = !0, Y.close();
                                    else this.keepaliveTrace("Received ping response"), z()
                                })) L = "Ping returned false"
                        } catch (N) {
                            L = (N instanceof Error ? N.message : "") || "Unknown error"
                        }
                        if (L) {
                            this.keepaliveTrace("Ping send failed: " + L), this.trace("Connection dropped due to ping send error: " + L), V = !0, Y.close();
                            return
                        }
                        K = setTimeout(() => {
                            D(), this.keepaliveTrace("Ping timeout passed without response"), this.trace("Connection dropped by keepalive timeout"), V = !0, Y.close()
                        }, this.keepaliveTimeoutMs), ($ = K.unref) === null || $ === void 0 || $.call(K)
                    }, z(), Y.on("close", () => {
                        var $, L;
                        if (!V) this.trace(`Connection dropped by client ${($=Y.socket)===null||$===void 0?void 0:$.remoteAddress}`);
                        if (I) clearTimeout(I);
                        if (W) clearTimeout(W);
                        if (D(), H !== null) clearTimeout(H.timeout), this.sessionIdleTimeouts.delete(Y);
                        (L = this.http2Servers.get(Z)) === null || L === void 0 || L.sessions.delete(Y)
                    })
                }
            }
            _channelzSessionHandler(Z) {
                return (Y) => {
                    var J, X, I, W;
                    let K = (0, yV.registerChannelzSocket)((X = (J = Y.socket) === null || J === void 0 ? void 0 : J.remoteAddress) !== null && X !== void 0 ? X : "unknown", this.getChannelzSessionInfo.bind(this, Y), this.channelzEnabled),
                        V = {
                            ref: K,
                            streamTracker: new yV.ChannelzCallTracker,
                            messagesSent: 0,
                            messagesReceived: 0,
                            keepAlivesSent: 0,
                            lastMessageSentTimestamp: null,
                            lastMessageReceivedTimestamp: null
                        };
                    (I = this.http2Servers.get(Z)) === null || I === void 0 || I.sessions.add(Y), this.sessions.set(Y, V);
                    let H = `${Y.socket.remoteAddress}:${Y.socket.remotePort}`;
                    this.channelzTrace.addTrace("CT_INFO", "Connection established by client " + H), this.trace("Connection established by client " + H), this.sessionChildrenTracker.refChild(K);
                    let D = null,
                        F = null,
                        E = null,
                        z = !1,
                        $ = this.enableIdleTimeout(Y);
                    if (this.maxConnectionAgeMs !== kVA) {
                        let j = this.maxConnectionAgeMs / 10,
                            P = Math.random() * j * 2 - j;
                        D = setTimeout(() => {
                            var b;
                            z = !0, this.channelzTrace.addTrace("CT_INFO", "Connection dropped by max connection age from " + H);
                            try {
                                Y.goaway(nw.constants.NGHTTP2_NO_ERROR, 2147483647, Zw2)
                            } catch (S) {
                                Y.destroy();
                                return
                            }
                            if (Y.close(), this.maxConnectionAgeGraceMs !== kVA) F = setTimeout(() => {
                                Y.destroy()
                            }, this.maxConnectionAgeGraceMs), (b = F.unref) === null || b === void 0 || b.call(F)
                        }, this.maxConnectionAgeMs + P), (W = D.unref) === null || W === void 0 || W.call(D)
                    }
                    let L = () => {
                            if (E) clearTimeout(E), E = null
                        },
                        N = () => {
                            return !Y.destroyed && this.keepaliveTimeMs < aW0 && this.keepaliveTimeMs > 0
                        },
                        M, R = () => {
                            var j;
                            if (!N()) return;
                            this.keepaliveTrace("Starting keepalive timer for " + this.keepaliveTimeMs + "ms"), E = setTimeout(() => {
                                L(), M()
                            }, this.keepaliveTimeMs), (j = E.unref) === null || j === void 0 || j.call(E)
                        };
                    M = () => {
                        var j;
                        if (!N()) return;
                        this.keepaliveTrace("Sending ping with timeout " + this.keepaliveTimeoutMs + "ms");
                        let P = "";
                        try {
                            if (!Y.ping((S, u, g) => {
                                    if (L(), S) this.keepaliveTrace("Ping failed with error: " + S.message), this.channelzTrace.addTrace("CT_INFO", "Connection dropped due to error of a ping frame " + S.message + " return in " + u), z = !0, Y.close();
                                    else this.keepaliveTrace("Received ping response"), R()
                                })) P = "Ping returned false"
                        } catch (b) {
                            P = (b instanceof Error ? b.message : "") || "Unknown error"
                        }
                        if (P) {
                            this.keepaliveTrace("Ping send failed: " + P), this.channelzTrace.addTrace("CT_INFO", "Connection dropped due to ping send error: " + P), z = !0, Y.close();
                            return
                        }
                        V.keepAlivesSent += 1, E = setTimeout(() => {
                            L(), this.keepaliveTrace("Ping timeout passed without response"), this.channelzTrace.addTrace("CT_INFO", "Connection dropped by keepalive timeout from " + H), z = !0, Y.close()
                        }, this.keepaliveTimeoutMs), (j = E.unref) === null || j === void 0 || j.call(E)
                    }, R(), Y.on("close", () => {
                        var j;
                        if (!z) this.channelzTrace.addTrace("CT_INFO", "Connection dropped by client " + H);
                        if (this.sessionChildrenTracker.unrefChild(K), (0, yV.unregisterChannelzRef)(K), D) clearTimeout(D);
                        if (F) clearTimeout(F);
                        if (L(), $ !== null) clearTimeout($.timeout), this.sessionIdleTimeouts.delete(Y);
                        (j = this.http2Servers.get(Z)) === null || j === void 0 || j.sessions.delete(Y), this.sessions.delete(Y)
                    })
                }
            }
            enableIdleTimeout(Z) {
                var Y, J;
                if (this.sessionIdleTimeout >= Bw2) return null;
                let X = {
                    activeStreams: 0,
                    lastIdle: Date.now(),
                    onClose: this.onStreamClose.bind(this, Z),
                    timeout: setTimeout(this.onIdleTimeout, this.sessionIdleTimeout, this, Z)
                };
                (J = (Y = X.timeout).unref) === null || J === void 0 || J.call(Y), this.sessionIdleTimeouts.set(Z, X);
                let {
                    socket: I
                } = Z;
                return this.trace("Enable idle timeout for " + I.remoteAddress + ":" + I.remotePort), X
            }
            onIdleTimeout(Z, Y) {
                let {
                    socket: J
                } = Y, X = Z.sessionIdleTimeouts.get(Y);
                if (X !== void 0 && X.activeStreams === 0)
                    if (Date.now() - X.lastIdle >= Z.sessionIdleTimeout) Z.trace("Session idle timeout triggered for " + (J === null || J === void 0 ? void 0 : J.remoteAddress) + ":" + (J === null || J === void 0 ? void 0 : J.remotePort) + " last idle at " + X.lastIdle), Z.closeSession(Y);
                    else X.timeout.refresh()
            }
            onStreamOpened(Z) {
                let Y = Z.session,
                    J = this.sessionIdleTimeouts.get(Y);
                if (J) J.activeStreams += 1, Z.once("close", J.onClose)
            }
            onStreamClose(Z) {
                var Y, J;
                let X = this.sessionIdleTimeouts.get(Z);
                if (X) {
                    if (X.activeStreams -= 1, X.activeStreams === 0) X.lastIdle = Date.now(), X.timeout.refresh(), this.trace("Session onStreamClose" + ((Y = Z.socket) === null || Y === void 0 ? void 0 : Y.remoteAddress) + ":" + ((J = Z.socket) === null || J === void 0 ? void 0 : J.remotePort) + " at " + X.lastIdle)
                }
            }
        }, (() => {
            let G = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            if (B = [DM5("Calling start() is no longer necessary. It can be safely omitted.")], IM5(A, null, B, {
                    kind: "method",
                    name: "start",
                    static: !1,
                    private: !1,
                    access: {
                        has: (Z) => ("start" in Z),
                        get: (Z) => Z.start
                    },
                    metadata: G
                }, null, Q), G) Object.defineProperty(A, Symbol.metadata, {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: G
            })
        })(), A
    })();
    Gr.Server = EM5;
    async function zM5(A, Q) {
        let B;

        function G(J, X, I, W) {
            if (J) {
                A.sendStatus((0, fVA.serverErrorToStatus)(J, I));
                return
            }
            A.sendMessage(X, () => {
                A.sendStatus({
                    code: NW.Status.OK,
                    details: "OK",
                    metadata: I !== null && I !== void 0 ? I : null
                })
            })
        }
        let Z, Y = null;
        A.start({
            onReceiveMetadata(J) {
                Z = J, A.startRead()
            },
            onReceiveMessage(J) {
                if (Y) {
                    A.sendStatus({
                        code: NW.Status.UNIMPLEMENTED,
                        details: `Received a second request message for server streaming method ${Q.path}`,
                        metadata: null
                    });
                    return
                }
                Y = J, A.startRead()
            },
            onReceiveHalfClose() {
                if (!Y) {
                    A.sendStatus({
                        code: NW.Status.UNIMPLEMENTED,
                        details: `Received no request message for server streaming method ${Q.path}`,
                        metadata: null
                    });
                    return
                }
                B = new fVA.ServerWritableStreamImpl(Q.path, A, Z, Y);
                try {
                    Q.func(B, G)
                } catch (J) {
                    A.sendStatus({
                        code: NW.Status.UNKNOWN,
                        details: `Server method handler threw error ${J.message}`,
                        metadata: null
                    })
                }
            },
            onCancel() {
                if (B) B.cancelled = !0, B.emit("cancelled", "cancelled")
            }
        })
    }

    function CM5(A, Q) {
        let B;

        function G(Z, Y, J, X) {
            if (Z) {
                A.sendStatus((0, fVA.serverErrorToStatus)(Z, J));
                return
            }
            A.sendMessage(Y, () => {
                A.sendStatus({
                    code: NW.Status.OK,
                    details: "OK",
                    metadata: J !== null && J !== void 0 ? J : null
                })
            })
        }
        A.start({
            onReceiveMetadata(Z) {
                B = new fVA.ServerDuplexStreamImpl(Q.path, A, Z);
                try {
                    Q.func(B, G)
                } catch (Y) {
                    A.sendStatus({
                        code: NW.Status.UNKNOWN,
                        details: `Server method handler threw error ${Y.message}`,
                        metadata: null
                    })
                }
            },
            onReceiveMessage(Z) {
                B.push(Z)
            },
            onReceiveHalfClose() {
                B.push(null)
            },
            onCancel() {
                if (B) B.cancelled = !0, B.emit("cancelled", "cancelled"), B.destroy()
            }
        })
    }

    function $M5(A, Q) {
        let B, G, Z = null;
        A.start({
            onReceiveMetadata(Y) {
                G = Y, A.startRead()
            },
            onReceiveMessage(Y) {
                if (Z) {
                    A.sendStatus({
                        code: NW.Status.UNIMPLEMENTED,
                        details: `Received a second request message for server streaming method ${Q.path}`,
                        metadata: null
                    });
                    return
                }
                Z = Y, A.startRead()
            },
            onReceiveHalfClose() {
                if (!Z) {
                    A.sendStatus({
                        code: NW.Status.UNIMPLEMENTED,
                        details: `Received no request message for server streaming method ${Q.path}`,
                        metadata: null
                    });
                    return
                }
                B = new fVA.ServerWritableStreamImpl(Q.path, A, G, Z);
                try {
                    Q.func(B)
                } catch (Y) {
                    A.sendStatus({
                        code: NW.Status.UNKNOWN,
                        details: `Server method handler threw error ${Y.message}`,
                        metadata: null
                    })
                }
            },
            onCancel() {
                if (B) B.cancelled = !0, B.emit("cancelled", "cancelled"), B.destroy()
            }
        })
    }

    function UM5(A, Q) {
        let B;
        A.start({
            onReceiveMetadata(G) {
                B = new fVA.ServerDuplexStreamImpl(Q.path, A, G);
                try {
                    Q.func(B)
                } catch (Z) {
                    A.sendStatus({
                        code: NW.Status.UNKNOWN,
                        details: `Server method handler threw error ${Z.message}`,
                        metadata: null
                    })
                }
            },
            onReceiveMessage(G) {
                B.push(G)
            },
            onReceiveHalfClose() {
                B.push(null)
            },
            onCancel() {
                if (B) B.cancelled = !0, B.emit("cancelled", "cancelled"), B.destroy()
            }
        })
    }
});
