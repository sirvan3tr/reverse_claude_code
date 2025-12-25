var eo = U((vC2) => {
    var __dirname = "/home/runner/code/tmp/claude-cli-external-build-2117/node_modules/@grpc/grpc-js/build/src";
    Object.defineProperty(vC2, "__esModule", {
        value: !0
    });
    vC2.registerChannelzSocket = vC2.registerChannelzServer = vC2.registerChannelzSubchannel = vC2.registerChannelzChannel = vC2.ChannelzCallTrackerStub = vC2.ChannelzCallTracker = vC2.ChannelzChildrenTrackerStub = vC2.ChannelzChildrenTracker = vC2.ChannelzTrace = vC2.ChannelzTraceStub = void 0;
    vC2.unregisterChannelzRef = Mq5;
    vC2.getChannelzHandlers = xC2;
    vC2.getChannelzServiceDefinition = yC2;
    vC2.setup = bq5;
    var PZ1 = LA("net"),
        K9A = tF2(),
        YxA = O$(),
        JxA = E3(),
        qq5 = lw(),
        Nq5 = BZ1(),
        Lq5 = ZZ1();

    function JW0(A) {
        return {
            channel_id: A.id,
            name: A.name
        }
    }

    function XW0(A) {
        return {
            subchannel_id: A.id,
            name: A.name
        }
    }

    function Oq5(A) {
        return {
            server_id: A.id
        }
    }

    function SZ1(A) {
        return {
            socket_id: A.id,
            name: A.name
        }
    }
    var qC2 = 32,
        IW0 = 100;
    class MC2 {
        constructor() {
            this.events = [], this.creationTimestamp = new Date, this.eventsLogged = 0
        }
        addTrace() {}
        getTraceMessage() {
            return {
                creation_timestamp: ek(this.creationTimestamp),
                num_events_logged: this.eventsLogged,
                events: []
            }
        }
    }
    vC2.ChannelzTraceStub = MC2;
    class RC2 {
        constructor() {
            this.events = [], this.eventsLogged = 0, this.creationTimestamp = new Date
        }
        addTrace(A, Q, B) {
            let G = new Date;
            if (this.events.push({
                    description: Q,
                    severity: A,
                    timestamp: G,
                    childChannel: (B === null || B === void 0 ? void 0 : B.kind) === "channel" ? B : void 0,
                    childSubchannel: (B === null || B === void 0 ? void 0 : B.kind) === "subchannel" ? B : void 0
                }), this.events.length >= qC2 * 2) this.events = this.events.slice(qC2);
            this.eventsLogged += 1
        }
        getTraceMessage() {
            return {
                creation_timestamp: ek(this.creationTimestamp),
                num_events_logged: this.eventsLogged,
                events: this.events.map((A) => {
                    return {
                        description: A.description,
                        severity: A.severity,
                        timestamp: ek(A.timestamp),
                        channel_ref: A.childChannel ? JW0(A.childChannel) : null,
                        subchannel_ref: A.childSubchannel ? XW0(A.childSubchannel) : null
                    }
                })
            }
        }
    }
    vC2.ChannelzTrace = RC2;
    class WW0 {
        constructor() {
            this.channelChildren = new K9A.OrderedMap, this.subchannelChildren = new K9A.OrderedMap, this.socketChildren = new K9A.OrderedMap, this.trackerMap = {
                ["channel"]: this.channelChildren,
                ["subchannel"]: this.subchannelChildren,
                ["socket"]: this.socketChildren
            }
        }
        refChild(A) {
            let Q = this.trackerMap[A.kind],
                B = Q.find(A.id);
            if (B.equals(Q.end())) Q.setElement(A.id, {
                ref: A,
                count: 1
            }, B);
            else B.pointer[1].count += 1
        }
        unrefChild(A) {
            let Q = this.trackerMap[A.kind],
                B = Q.getElementByKey(A.id);
            if (B !== void 0) {
                if (B.count -= 1, B.count === 0) Q.eraseElementByKey(A.id)
            }
        }
        getChildLists() {
            return {
                channels: this.channelChildren,
                subchannels: this.subchannelChildren,
                sockets: this.socketChildren
            }
        }
    }
    vC2.ChannelzChildrenTracker = WW0;
    class _C2 extends WW0 {
        refChild() {}
        unrefChild() {}
    }
    vC2.ChannelzChildrenTrackerStub = _C2;
    class KW0 {
        constructor() {
            this.callsStarted = 0, this.callsSucceeded = 0, this.callsFailed = 0, this.lastCallStartedTimestamp = null
        }
        addCallStarted() {
            this.callsStarted += 1, this.lastCallStartedTimestamp = new Date
        }
        addCallSucceeded() {
            this.callsSucceeded += 1
        }
        addCallFailed() {
            this.callsFailed += 1
        }
    }
    vC2.ChannelzCallTracker = KW0;
    class jC2 extends KW0 {
        addCallStarted() {}
        addCallSucceeded() {}
        addCallFailed() {}
    }
    vC2.ChannelzCallTrackerStub = jC2;
    var rm = {
            ["channel"]: new K9A.OrderedMap,
            ["subchannel"]: new K9A.OrderedMap,
            ["server"]: new K9A.OrderedMap,
            ["socket"]: new K9A.OrderedMap
        },
        xZ1 = (A) => {
            let Q = 1;

            function B() {
                return Q++
            }
            let G = rm[A];
            return (Z, Y, J) => {
                let X = B(),
                    I = {
                        id: X,
                        name: Z,
                        kind: A
                    };
                if (J) G.setElement(X, {
                    ref: I,
                    getInfo: Y
                });
                return I
            }
        };
    vC2.registerChannelzChannel = xZ1("channel");
    vC2.registerChannelzSubchannel = xZ1("subchannel");
    vC2.registerChannelzServer = xZ1("server");
    vC2.registerChannelzSocket = xZ1("socket");

    function Mq5(A) {
        rm[A.kind].eraseElementByKey(A.id)
    }

    function Rq5(A) {
        let Q = Number.parseInt(A, 16);
        return [Q / 256 | 0, Q % 256]
    }

    function NC2(A) {
        if (A === "") return [];
        let Q = A.split(":").map((G) => Rq5(G));
        return [].concat(...Q)
    }

    function _q5(A) {
        return (0, PZ1.isIPv6)(A) && A.toLowerCase().startsWith("::ffff:") && (0, PZ1.isIPv4)(A.substring(7))
    }

    function LC2(A) {
        return Buffer.from(Uint8Array.from(A.split(".").map((Q) => Number.parseInt(Q))))
    }

    function jq5(A) {
        if ((0, PZ1.isIPv4)(A)) return LC2(A);
        else if (_q5(A)) return LC2(A.substring(7));
        else if ((0, PZ1.isIPv6)(A)) {
            let Q, B, G = A.indexOf("::");
            if (G === -1) Q = A, B = "";
            else Q = A.substring(0, G), B = A.substring(G + 2);
            let Z = Buffer.from(NC2(Q)),
                Y = Buffer.from(NC2(B)),
                J = Buffer.alloc(16 - Z.length - Y.length, 0);
            return Buffer.concat([Z, J, Y])
        } else return null
    }

    function TC2(A) {
        switch (A) {
            case YxA.ConnectivityState.CONNECTING:
                return {
                    state: "CONNECTING"
                };
            case YxA.ConnectivityState.IDLE:
                return {
                    state: "IDLE"
                };
            case YxA.ConnectivityState.READY:
                return {
                    state: "READY"
                };
            case YxA.ConnectivityState.SHUTDOWN:
                return {
                    state: "SHUTDOWN"
                };
            case YxA.ConnectivityState.TRANSIENT_FAILURE:
                return {
                    state: "TRANSIENT_FAILURE"
                };
            default:
                return {
                    state: "UNKNOWN"
                }
        }
    }

    function ek(A) {
        if (!A) return null;
        let Q = A.getTime();
        return {
            seconds: Q / 1000 | 0,
            nanos: Q % 1000 * 1e6
        }
    }

    function PC2(A) {
        let Q = A.getInfo(),
            B = [],
            G = [];
        return Q.children.channels.forEach((Z) => {
            B.push(JW0(Z[1].ref))
        }), Q.children.subchannels.forEach((Z) => {
            G.push(XW0(Z[1].ref))
        }), {
            ref: JW0(A.ref),
            data: {
                target: Q.target,
                state: TC2(Q.state),
                calls_started: Q.callTracker.callsStarted,
                calls_succeeded: Q.callTracker.callsSucceeded,
                calls_failed: Q.callTracker.callsFailed,
                last_call_started_timestamp: ek(Q.callTracker.lastCallStartedTimestamp),
                trace: Q.trace.getTraceMessage()
            },
            channel_ref: B,
            subchannel_ref: G
        }
    }

    function Tq5(A, Q) {
        let B = parseInt(A.request.channel_id, 10),
            G = rm.channel.getElementByKey(B);
        if (G === void 0) {
            Q({
                code: JxA.Status.NOT_FOUND,
                details: "No channel data found for id " + B
            });
            return
        }
        Q(null, {
            channel: PC2(G)
        })
    }

    function Pq5(A, Q) {
        let B = parseInt(A.request.max_results, 10) || IW0,
            G = [],
            Z = parseInt(A.request.start_channel_id, 10),
            Y = rm.channel,
            J;
        for (J = Y.lowerBound(Z); !J.equals(Y.end()) && G.length < B; J = J.next()) G.push(PC2(J.pointer[1]));
        Q(null, {
            channel: G,
            end: J.equals(Y.end())
        })
    }

    function SC2(A) {
        let Q = A.getInfo(),
            B = [];
        return Q.listenerChildren.sockets.forEach((G) => {
            B.push(SZ1(G[1].ref))
        }), {
            ref: Oq5(A.ref),
            data: {
                calls_started: Q.callTracker.callsStarted,
                calls_succeeded: Q.callTracker.callsSucceeded,
                calls_failed: Q.callTracker.callsFailed,
                last_call_started_timestamp: ek(Q.callTracker.lastCallStartedTimestamp),
                trace: Q.trace.getTraceMessage()
            },
            listen_socket: B
        }
    }

    function Sq5(A, Q) {
        let B = parseInt(A.request.server_id, 10),
            Z = rm.server.getElementByKey(B);
        if (Z === void 0) {
            Q({
                code: JxA.Status.NOT_FOUND,
                details: "No server data found for id " + B
            });
            return
        }
        Q(null, {
            server: SC2(Z)
        })
    }

    function xq5(A, Q) {
        let B = parseInt(A.request.max_results, 10) || IW0,
            G = parseInt(A.request.start_server_id, 10),
            Z = rm.server,
            Y = [],
            J;
        for (J = Z.lowerBound(G); !J.equals(Z.end()) && Y.length < B; J = J.next()) Y.push(SC2(J.pointer[1]));
        Q(null, {
            server: Y,
            end: J.equals(Z.end())
        })
    }

    function yq5(A, Q) {
        let B = parseInt(A.request.subchannel_id, 10),
            G = rm.subchannel.getElementByKey(B);
        if (G === void 0) {
            Q({
                code: JxA.Status.NOT_FOUND,
                details: "No subchannel data found for id " + B
            });
            return
        }
        let Z = G.getInfo(),
            Y = [];
        Z.children.sockets.forEach((X) => {
            Y.push(SZ1(X[1].ref))
        });
        let J = {
            ref: XW0(G.ref),
            data: {
                target: Z.target,
                state: TC2(Z.state),
                calls_started: Z.callTracker.callsStarted,
                calls_succeeded: Z.callTracker.callsSucceeded,
                calls_failed: Z.callTracker.callsFailed,
                last_call_started_timestamp: ek(Z.callTracker.lastCallStartedTimestamp),
                trace: Z.trace.getTraceMessage()
            },
            socket_ref: Y
        };
        Q(null, {
            subchannel: J
        })
    }

    function OC2(A) {
        var Q;
        if ((0, qq5.isTcpSubchannelAddress)(A)) return {
            address: "tcpip_address",
            tcpip_address: {
                ip_address: (Q = jq5(A.host)) !== null && Q !== void 0 ? Q : void 0,
                port: A.port
            }
        };
        else return {
            address: "uds_address",
            uds_address: {
                filename: A.path
            }
        }
    }

    function vq5(A, Q) {
        var B, G, Z, Y, J;
        let X = parseInt(A.request.socket_id, 10),
            I = rm.socket.getElementByKey(X);
        if (I === void 0) {
            Q({
                code: JxA.Status.NOT_FOUND,
                details: "No socket data found for id " + X
            });
            return
        }
        let W = I.getInfo(),
            K = W.security ? {
                model: "tls",
                tls: {
                    cipher_suite: W.security.cipherSuiteStandardName ? "standard_name" : "other_name",
                    standard_name: (B = W.security.cipherSuiteStandardName) !== null && B !== void 0 ? B : void 0,
                    other_name: (G = W.security.cipherSuiteOtherName) !== null && G !== void 0 ? G : void 0,
                    local_certificate: (Z = W.security.localCertificate) !== null && Z !== void 0 ? Z : void 0,
                    remote_certificate: (Y = W.security.remoteCertificate) !== null && Y !== void 0 ? Y : void 0
                }
            } : null,
            V = {
                ref: SZ1(I.ref),
                local: W.localAddress ? OC2(W.localAddress) : null,
                remote: W.remoteAddress ? OC2(W.remoteAddress) : null,
                remote_name: (J = W.remoteName) !== null && J !== void 0 ? J : void 0,
                security: K,
                data: {
                    keep_alives_sent: W.keepAlivesSent,
                    streams_started: W.streamsStarted,
                    streams_succeeded: W.streamsSucceeded,
                    streams_failed: W.streamsFailed,
                    last_local_stream_created_timestamp: ek(W.lastLocalStreamCreatedTimestamp),
                    last_remote_stream_created_timestamp: ek(W.lastRemoteStreamCreatedTimestamp),
                    messages_received: W.messagesReceived,
                    messages_sent: W.messagesSent,
                    last_message_received_timestamp: ek(W.lastMessageReceivedTimestamp),
                    last_message_sent_timestamp: ek(W.lastMessageSentTimestamp),
                    local_flow_control_window: W.localFlowControlWindow ? {
                        value: W.localFlowControlWindow
                    } : null,
                    remote_flow_control_window: W.remoteFlowControlWindow ? {
                        value: W.remoteFlowControlWindow
                    } : null
                }
            };
        Q(null, {
            socket: V
        })
    }

    function kq5(A, Q) {
        let B = parseInt(A.request.server_id, 10),
            G = rm.server.getElementByKey(B);
        if (G === void 0) {
            Q({
                code: JxA.Status.NOT_FOUND,
                details: "No server data found for id " + B
            });
            return
        }
        let Z = parseInt(A.request.start_socket_id, 10),
            Y = parseInt(A.request.max_results, 10) || IW0,
            X = G.getInfo().sessionChildren.sockets,
            I = [],
            W;
        for (W = X.lowerBound(Z); !W.equals(X.end()) && I.length < Y; W = W.next()) I.push(SZ1(W.pointer[1].ref));
        Q(null, {
            socket_ref: I,
            end: W.equals(X.end())
        })
    }

    function xC2() {
        return {
            GetChannel: Tq5,
            GetTopChannels: Pq5,
            GetServer: Sq5,
            GetServers: xq5,
            GetSubchannel: yq5,
            GetSocket: vq5,
            GetServerSockets: kq5
        }
    }
    var TZ1 = null;

    function yC2() {
        if (TZ1) return TZ1;
        let A = YW0().loadSync,
            Q = A("channelz.proto", {
                keepCase: !0,
                longs: String,
                enums: String,
                defaults: !0,
                oneofs: !0,
                includeDirs: [`${__dirname}/../../proto`]
            });
        return TZ1 = (0, Lq5.loadPackageDefinition)(Q).grpc.channelz.v1.Channelz.service, TZ1
    }

    function bq5() {
        (0, Nq5.registerAdminService)(yC2, xC2)
    }
});
