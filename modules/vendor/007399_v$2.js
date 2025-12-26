var v$2 = U((x$2) => {
    Object.defineProperty(x$2, "__esModule", {
        value: !0
    });
    x$2.Http2SubchannelConnector = void 0;
    var V9A = LA("http2"),
        XL5 = LA("tls"),
        gZ1 = eo(),
        DxA = E3(),
        IL5 = LW0(),
        xVA = eZ(),
        WL5 = mP(),
        uZ1 = lw(),
        RW0 = L$(),
        KL5 = LA("net"),
        VL5 = T$2(),
        HL5 = yZ1(),
        _W0 = "transport",
        DL5 = "transport_flowctrl",
        FL5 = mX0().version,
        {
            HTTP2_HEADER_AUTHORITY: EL5,
            HTTP2_HEADER_CONTENT_TYPE: zL5,
            HTTP2_HEADER_METHOD: CL5,
            HTTP2_HEADER_PATH: $L5,
            HTTP2_HEADER_TE: UL5,
            HTTP2_HEADER_USER_AGENT: wL5
        } = V9A.constants,
        qL5 = 20000,
        NL5 = Buffer.from("too_many_pings", "ascii");
    class P$2 {
        constructor(A, Q, B, G) {
            if (this.session = A, this.options = B, this.remoteName = G, this.keepaliveTimer = null, this.pendingSendKeepalivePing = !1, this.activeCalls = new Set, this.disconnectListeners = [], this.disconnectHandled = !1, this.channelzEnabled = !0, this.keepalivesSent = 0, this.messagesSent = 0, this.messagesReceived = 0, this.lastMessageSentTimestamp = null, this.lastMessageReceivedTimestamp = null, this.subchannelAddressString = (0, uZ1.subchannelAddressToString)(Q), B["grpc.enable_channelz"] === 0) this.channelzEnabled = !1, this.streamTracker = new gZ1.ChannelzCallTrackerStub;
            else this.streamTracker = new gZ1.ChannelzCallTracker;
            if (this.channelzRef = (0, gZ1.registerChannelzSocket)(this.subchannelAddressString, () => this.getChannelzInfo(), this.channelzEnabled), this.userAgent = [B["grpc.primary_user_agent"], `grpc-node-js/${FL5}`, B["grpc.secondary_user_agent"]].filter((Z) => Z).join(" "), "grpc.keepalive_time_ms" in B) this.keepaliveTimeMs = B["grpc.keepalive_time_ms"];
            else this.keepaliveTimeMs = -1;
            if ("grpc.keepalive_timeout_ms" in B) this.keepaliveTimeoutMs = B["grpc.keepalive_timeout_ms"];
            else this.keepaliveTimeoutMs = qL5;
            if ("grpc.keepalive_permit_without_calls" in B) this.keepaliveWithoutCalls = B["grpc.keepalive_permit_without_calls"] === 1;
            else this.keepaliveWithoutCalls = !1;
            if (A.once("close", () => {
                    this.trace("session closed"), this.handleDisconnect()
                }), A.once("goaway", (Z, Y, J) => {
                    let X = !1;
                    if (Z === V9A.constants.NGHTTP2_ENHANCE_YOUR_CALM && J && J.equals(NL5)) X = !0;
                    this.trace("connection closed by GOAWAY with code " + Z + " and data " + (J === null || J === void 0 ? void 0 : J.toString())), this.reportDisconnectToOwner(X)
                }), A.once("error", (Z) => {
                    this.trace("connection closed with error " + Z.message), this.handleDisconnect()
                }), A.socket.once("close", (Z) => {
                    this.trace("connection closed. hadError=" + Z), this.handleDisconnect()
                }), xVA.isTracerEnabled(_W0)) A.on("remoteSettings", (Z) => {
                this.trace("new settings received" + (this.session !== A ? " on the old connection" : "") + ": " + JSON.stringify(Z))
            }), A.on("localSettings", (Z) => {
                this.trace("local settings acknowledged by remote" + (this.session !== A ? " on the old connection" : "") + ": " + JSON.stringify(Z))
            });
            if (this.keepaliveWithoutCalls) this.maybeStartKeepalivePingTimer();
            if (A.socket instanceof XL5.TLSSocket) this.authContext = {
                transportSecurityType: "ssl",
                sslPeerCertificate: A.socket.getPeerCertificate()
            };
            else this.authContext = {}
        }
        getChannelzInfo() {
            var A, Q, B;
            let G = this.session.socket,
                Z = G.remoteAddress ? (0, uZ1.stringToSubchannelAddress)(G.remoteAddress, G.remotePort) : null,
                Y = G.localAddress ? (0, uZ1.stringToSubchannelAddress)(G.localAddress, G.localPort) : null,
                J;
            if (this.session.encrypted) {
                let I = G,
                    W = I.getCipher(),
                    K = I.getCertificate(),
                    V = I.getPeerCertificate();
                J = {
                    cipherSuiteStandardName: (A = W.standardName) !== null && A !== void 0 ? A : null,
                    cipherSuiteOtherName: W.standardName ? null : W.name,
                    localCertificate: K && "raw" in K ? K.raw : null,
                    remoteCertificate: V && "raw" in V ? V.raw : null
                }
            } else J = null;
            return {
                remoteAddress: Z,
                localAddress: Y,
                security: J,
                remoteName: this.remoteName,
                streamsStarted: this.streamTracker.callsStarted,
                streamsSucceeded: this.streamTracker.callsSucceeded,
                streamsFailed: this.streamTracker.callsFailed,
                messagesSent: this.messagesSent,
                messagesReceived: this.messagesReceived,
                keepAlivesSent: this.keepalivesSent,
                lastLocalStreamCreatedTimestamp: this.streamTracker.lastCallStartedTimestamp,
                lastRemoteStreamCreatedTimestamp: null,
                lastMessageSentTimestamp: this.lastMessageSentTimestamp,
                lastMessageReceivedTimestamp: this.lastMessageReceivedTimestamp,
                localFlowControlWindow: (Q = this.session.state.localWindowSize) !== null && Q !== void 0 ? Q : null,
                remoteFlowControlWindow: (B = this.session.state.remoteWindowSize) !== null && B !== void 0 ? B : null
            }
        }
        trace(A) {
            xVA.trace(DxA.LogVerbosity.DEBUG, _W0, "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A)
        }
        keepaliveTrace(A) {
            xVA.trace(DxA.LogVerbosity.DEBUG, "keepalive", "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A)
        }
        flowControlTrace(A) {
            xVA.trace(DxA.LogVerbosity.DEBUG, DL5, "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A)
        }
        internalsTrace(A) {
            xVA.trace(DxA.LogVerbosity.DEBUG, "transport_internals", "(" + this.channelzRef.id + ") " + this.subchannelAddressString + " " + A)
        }
        reportDisconnectToOwner(A) {
            if (this.disconnectHandled) return;
            this.disconnectHandled = !0, this.disconnectListeners.forEach((Q) => Q(A))
        }
        handleDisconnect() {
            this.clearKeepaliveTimeout(), this.reportDisconnectToOwner(!1);
            for (let A of this.activeCalls) A.onDisconnect();
            setImmediate(() => {
                this.session.destroy()
            })
        }
        addDisconnectListener(A) {
            this.disconnectListeners.push(A)
        }
        canSendPing() {
            return !this.session.destroyed && this.keepaliveTimeMs > 0 && (this.keepaliveWithoutCalls || this.activeCalls.size > 0)
        }
        maybeSendPing() {
            var A, Q;
            if (!this.canSendPing()) {
                this.pendingSendKeepalivePing = !0;
                return
            }
            if (this.keepaliveTimer) {
                console.error("keepaliveTimeout is not null");
                return
            }
            if (this.channelzEnabled) this.keepalivesSent += 1;
            this.keepaliveTrace("Sending ping with timeout " + this.keepaliveTimeoutMs + "ms"), this.keepaliveTimer = setTimeout(() => {
                this.keepaliveTimer = null, this.keepaliveTrace("Ping timeout passed without response"), this.handleDisconnect()
            }, this.keepaliveTimeoutMs), (Q = (A = this.keepaliveTimer).unref) === null || Q === void 0 || Q.call(A);
            let B = "";
            try {
                if (!this.session.ping((Z, Y, J) => {
                        if (this.clearKeepaliveTimeout(), Z) this.keepaliveTrace("Ping failed with error " + Z.message), this.handleDisconnect();
                        else this.keepaliveTrace("Received ping response"), this.maybeStartKeepalivePingTimer()
                    })) B = "Ping returned false"
            } catch (G) {
                B = (G instanceof Error ? G.message : "") || "Unknown error"
            }
            if (B) this.keepaliveTrace("Ping send failed: " + B), this.handleDisconnect()
        }
        maybeStartKeepalivePingTimer() {
            var A, Q;
            if (!this.canSendPing()) return;
            if (this.pendingSendKeepalivePing) this.pendingSendKeepalivePing = !1, this.maybeSendPing();
            else if (!this.keepaliveTimer) this.keepaliveTrace("Starting keepalive timer for " + this.keepaliveTimeMs + "ms"), this.keepaliveTimer = setTimeout(() => {
                this.keepaliveTimer = null, this.maybeSendPing()
            }, this.keepaliveTimeMs), (Q = (A = this.keepaliveTimer).unref) === null || Q === void 0 || Q.call(A)
        }
        clearKeepaliveTimeout() {
            if (this.keepaliveTimer) clearTimeout(this.keepaliveTimer), this.keepaliveTimer = null
        }
        removeActiveCall(A) {
            if (this.activeCalls.delete(A), this.activeCalls.size === 0) this.session.unref()
        }
        addActiveCall(A) {
            if (this.activeCalls.add(A), this.activeCalls.size === 1) {
                if (this.session.ref(), !this.keepaliveWithoutCalls) this.maybeStartKeepalivePingTimer()
            }
        }
        createCall(A, Q, B, G, Z) {
            let Y = A.toHttp2Headers();
            Y[EL5] = Q, Y[wL5] = this.userAgent, Y[zL5] = "application/grpc", Y[CL5] = "POST", Y[$L5] = B, Y[UL5] = "trailers";
            let J;
            try {
                J = this.session.request(Y)
            } catch (W) {
                throw this.handleDisconnect(), W
            }
            this.flowControlTrace("local window size: " + this.session.state.localWindowSize + " remote window size: " + this.session.state.remoteWindowSize), this.internalsTrace("session.closed=" + this.session.closed + " session.destroyed=" + this.session.destroyed + " session.socket.destroyed=" + this.session.socket.destroyed);
            let X, I;
            if (this.channelzEnabled) this.streamTracker.addCallStarted(), X = {
                addMessageSent: () => {
                    var W;
                    this.messagesSent += 1, this.lastMessageSentTimestamp = new Date, (W = Z.addMessageSent) === null || W === void 0 || W.call(Z)
                },
                addMessageReceived: () => {
                    var W;
                    this.messagesReceived += 1, this.lastMessageReceivedTimestamp = new Date, (W = Z.addMessageReceived) === null || W === void 0 || W.call(Z)
                },
                onCallEnd: (W) => {
                    var K;
                    (K = Z.onCallEnd) === null || K === void 0 || K.call(Z, W), this.removeActiveCall(I)
                },
                onStreamEnd: (W) => {
                    var K;
                    if (W) this.streamTracker.addCallSucceeded();
                    else this.streamTracker.addCallFailed();
                    (K = Z.onStreamEnd) === null || K === void 0 || K.call(Z, W)
                }
            };
            else X = {
                addMessageSent: () => {
                    var W;
                    (W = Z.addMessageSent) === null || W === void 0 || W.call(Z)
                },
                addMessageReceived: () => {
                    var W;
                    (W = Z.addMessageReceived) === null || W === void 0 || W.call(Z)
                },
                onCallEnd: (W) => {
                    var K;
                    (K = Z.onCallEnd) === null || K === void 0 || K.call(Z, W), this.removeActiveCall(I)
                },
                onStreamEnd: (W) => {
                    var K;
                    (K = Z.onStreamEnd) === null || K === void 0 || K.call(Z, W)
                }
            };
            return I = new VL5.Http2SubchannelCall(J, X, G, this, (0, HL5.getNextCallNumber)()), this.addActiveCall(I), I
        }
        getChannelzRef() {
            return this.channelzRef
        }
        getPeerName() {
            return this.subchannelAddressString
        }
        getOptions() {
            return this.options
        }
        getAuthContext() {
            return this.authContext
        }
        shutdown() {
            this.session.close(), (0, gZ1.unregisterChannelzRef)(this.channelzRef)
        }
    }
    class S$2 {
        constructor(A) {
            this.channelTarget = A, this.session = null, this.isShutdown = !1
        }
        trace(A) {
            xVA.trace(DxA.LogVerbosity.DEBUG, _W0, (0, RW0.uriToString)(this.channelTarget) + " " + A)
        }
        createSession(A, Q, B) {
            if (this.isShutdown) return Promise.reject();
            if (A.socket.closed) return Promise.reject("Connection closed before starting HTTP/2 handshake");
            return new Promise((G, Z) => {
                var Y, J, X, I, W, K, V;
                let H = null,
                    D = this.channelTarget;
                if ("grpc.http_connect_target" in B) {
                    let b = (0, RW0.parseUri)(B["grpc.http_connect_target"]);
                    if (b) D = b, H = (0, RW0.uriToString)(b)
                }
                let F = A.secure ? "https" : "http",
                    E = (0, WL5.getDefaultAuthority)(D),
                    z = () => {
                        var b;
                        (b = this.session) === null || b === void 0 || b.destroy(), this.session = null, setImmediate(() => {
                            if (!P) P = !0, Z(`${j.trim()} (${new Date().toISOString()})`)
                        })
                    },
                    $ = (b) => {
                        var S;
                        if ((S = this.session) === null || S === void 0 || S.destroy(), j = b.message, this.trace("connection failed with error " + j), !P) P = !0, Z(`${j} (${new Date().toISOString()})`)
                    },
                    L = {
                        createConnection: (b, S) => {
                            return A.socket
                        },
                        settings: {
                            initialWindowSize: (I = (Y = B["grpc-node.flow_control_window"]) !== null && Y !== void 0 ? Y : (X = (J = V9A.getDefaultSettings) === null || J === void 0 ? void 0 : J.call(V9A)) === null || X === void 0 ? void 0 : X.initialWindowSize) !== null && I !== void 0 ? I : 65535
                        }
                    },
                    N = V9A.connect(`${F}://${E}`, L),
                    M = (V = (K = (W = V9A.getDefaultSettings) === null || W === void 0 ? void 0 : W.call(V9A)) === null || K === void 0 ? void 0 : K.initialWindowSize) !== null && V !== void 0 ? V : 65535,
                    R = B["grpc-node.flow_control_window"];
                this.session = N;
                let j = "Failed to connect",
                    P = !1;
                N.unref(), N.once("remoteSettings", () => {
                    var b;
                    if (R && R > M) try {
                        N.setLocalWindowSize(R)
                    } catch (S) {
                        let u = R - ((b = N.state.localWindowSize) !== null && b !== void 0 ? b : M);
                        if (u > 0) N.incrementWindowSize(u)
                    }
                    N.removeAllListeners(), A.socket.removeListener("close", z), A.socket.removeListener("error", $), G(new P$2(N, Q, B, H)), this.session = null
                }), N.once("close", z), N.once("error", $), A.socket.once("close", z), A.socket.once("error", $)
            })
        }
        tcpConnect(A, Q) {
            return (0, IL5.getProxiedConnection)(A, Q).then((B) => {
                if (B) return B;
                else return new Promise((G, Z) => {
                    let Y = () => {
                            Z(Error("Socket closed"))
                        },
                        J = (I) => {
                            Z(I)
                        },
                        X = KL5.connect(A, () => {
                            X.removeListener("close", Y), X.removeListener("error", J), G(X)
                        });
                    X.once("close", Y), X.once("error", J)
                })
            })
        }
        async connect(A, Q, B) {
            if (this.isShutdown) return Promise.reject();
            let G = null,
                Z = null,
                Y = (0, uZ1.subchannelAddressToString)(A);
            try {
                return this.trace(Y + " Waiting for secureConnector to be ready"), await Q.waitForReady(), this.trace(Y + " secureConnector is ready"), G = await this.tcpConnect(A, B), G.setNoDelay(), this.trace(Y + " Established TCP connection"), Z = await Q.connect(G), this.trace(Y + " Established secure connection"), this.createSession(Z, A, B)
            } catch (J) {
                throw G === null || G === void 0 || G.destroy(), Z === null || Z === void 0 || Z.socket.destroy(), J
            }
        }
        shutdown() {
            var A;
            this.isShutdown = !0, (A = this.session) === null || A === void 0 || A.close(), this.session = null
        }
    }
    x$2.Http2SubchannelConnector = S$2
});
