var iW0 = U((tU2) => {
    Object.defineProperty(tU2, "__esModule", {
        value: !0
    });
    tU2.BaseServerInterceptingCall = tU2.ServerInterceptingCall = tU2.ResponderBuilder = tU2.ServerListenerBuilder = void 0;
    tU2.isInterceptingServerListener = rO5;
    tU2.getServerInterceptingCall = QM5;
    var eZ1 = JD(),
        iw = E3(),
        vVA = LA("http2"),
        gU2 = dG1(),
        uU2 = LA("zlib"),
        aO5 = OW0(),
        lU2 = eZ(),
        oO5 = LA("tls"),
        mU2 = rZ1(),
        iU2 = "server_call";

    function F9A(A) {
        lU2.trace(iw.LogVerbosity.DEBUG, iU2, A)
    }
    class nU2 {
        constructor() {
            this.metadata = void 0, this.message = void 0, this.halfClose = void 0, this.cancel = void 0
        }
        withOnReceiveMetadata(A) {
            return this.metadata = A, this
        }
        withOnReceiveMessage(A) {
            return this.message = A, this
        }
        withOnReceiveHalfClose(A) {
            return this.halfClose = A, this
        }
        withOnCancel(A) {
            return this.cancel = A, this
        }
        build() {
            return {
                onReceiveMetadata: this.metadata,
                onReceiveMessage: this.message,
                onReceiveHalfClose: this.halfClose,
                onCancel: this.cancel
            }
        }
    }
    tU2.ServerListenerBuilder = nU2;

    function rO5(A) {
        return A.onReceiveMetadata !== void 0 && A.onReceiveMetadata.length === 1
    }
    class aU2 {
        constructor(A, Q) {
            this.listener = A, this.nextListener = Q, this.cancelled = !1, this.processingMetadata = !1, this.hasPendingMessage = !1, this.pendingMessage = null, this.processingMessage = !1, this.hasPendingHalfClose = !1
        }
        processPendingMessage() {
            if (this.hasPendingMessage) this.nextListener.onReceiveMessage(this.pendingMessage), this.pendingMessage = null, this.hasPendingMessage = !1
        }
        processPendingHalfClose() {
            if (this.hasPendingHalfClose) this.nextListener.onReceiveHalfClose(), this.hasPendingHalfClose = !1
        }
        onReceiveMetadata(A) {
            if (this.cancelled) return;
            this.processingMetadata = !0, this.listener.onReceiveMetadata(A, (Q) => {
                if (this.processingMetadata = !1, this.cancelled) return;
                this.nextListener.onReceiveMetadata(Q), this.processPendingMessage(), this.processPendingHalfClose()
            })
        }
        onReceiveMessage(A) {
            if (this.cancelled) return;
            this.processingMessage = !0, this.listener.onReceiveMessage(A, (Q) => {
                if (this.processingMessage = !1, this.cancelled) return;
                if (this.processingMetadata) this.pendingMessage = Q, this.hasPendingMessage = !0;
                else this.nextListener.onReceiveMessage(Q), this.processPendingHalfClose()
            })
        }
        onReceiveHalfClose() {
            if (this.cancelled) return;
            this.listener.onReceiveHalfClose(() => {
                if (this.cancelled) return;
                if (this.processingMetadata || this.processingMessage) this.hasPendingHalfClose = !0;
                else this.nextListener.onReceiveHalfClose()
            })
        }
        onCancel() {
            this.cancelled = !0, this.listener.onCancel(), this.nextListener.onCancel()
        }
    }
    class oU2 {
        constructor() {
            this.start = void 0, this.metadata = void 0, this.message = void 0, this.status = void 0
        }
        withStart(A) {
            return this.start = A, this
        }
        withSendMetadata(A) {
            return this.metadata = A, this
        }
        withSendMessage(A) {
            return this.message = A, this
        }
        withSendStatus(A) {
            return this.status = A, this
        }
        build() {
            return {
                start: this.start,
                sendMetadata: this.metadata,
                sendMessage: this.message,
                sendStatus: this.status
            }
        }
    }
    tU2.ResponderBuilder = oU2;
    var sZ1 = {
            onReceiveMetadata: (A, Q) => {
                Q(A)
            },
            onReceiveMessage: (A, Q) => {
                Q(A)
            },
            onReceiveHalfClose: (A) => {
                A()
            },
            onCancel: () => {}
        },
        tZ1 = {
            start: (A) => {
                A()
            },
            sendMetadata: (A, Q) => {
                Q(A)
            },
            sendMessage: (A, Q) => {
                Q(A)
            },
            sendStatus: (A, Q) => {
                Q(A)
            }
        };
    class rU2 {
        constructor(A, Q) {
            var B, G, Z, Y;
            this.nextCall = A, this.processingMetadata = !1, this.sentMetadata = !1, this.processingMessage = !1, this.pendingMessage = null, this.pendingMessageCallback = null, this.pendingStatus = null, this.responder = {
                start: (B = Q === null || Q === void 0 ? void 0 : Q.start) !== null && B !== void 0 ? B : tZ1.start,
                sendMetadata: (G = Q === null || Q === void 0 ? void 0 : Q.sendMetadata) !== null && G !== void 0 ? G : tZ1.sendMetadata,
                sendMessage: (Z = Q === null || Q === void 0 ? void 0 : Q.sendMessage) !== null && Z !== void 0 ? Z : tZ1.sendMessage,
                sendStatus: (Y = Q === null || Q === void 0 ? void 0 : Q.sendStatus) !== null && Y !== void 0 ? Y : tZ1.sendStatus
            }
        }
        processPendingMessage() {
            if (this.pendingMessageCallback) this.nextCall.sendMessage(this.pendingMessage, this.pendingMessageCallback), this.pendingMessage = null, this.pendingMessageCallback = null
        }
        processPendingStatus() {
            if (this.pendingStatus) this.nextCall.sendStatus(this.pendingStatus), this.pendingStatus = null
        }
        start(A) {
            this.responder.start((Q) => {
                var B, G, Z, Y;
                let J = {
                        onReceiveMetadata: (B = Q === null || Q === void 0 ? void 0 : Q.onReceiveMetadata) !== null && B !== void 0 ? B : sZ1.onReceiveMetadata,
                        onReceiveMessage: (G = Q === null || Q === void 0 ? void 0 : Q.onReceiveMessage) !== null && G !== void 0 ? G : sZ1.onReceiveMessage,
                        onReceiveHalfClose: (Z = Q === null || Q === void 0 ? void 0 : Q.onReceiveHalfClose) !== null && Z !== void 0 ? Z : sZ1.onReceiveHalfClose,
                        onCancel: (Y = Q === null || Q === void 0 ? void 0 : Q.onCancel) !== null && Y !== void 0 ? Y : sZ1.onCancel
                    },
                    X = new aU2(J, A);
                this.nextCall.start(X)
            })
        }
        sendMetadata(A) {
            this.processingMetadata = !0, this.sentMetadata = !0, this.responder.sendMetadata(A, (Q) => {
                this.processingMetadata = !1, this.nextCall.sendMetadata(Q), this.processPendingMessage(), this.processPendingStatus()
            })
        }
        sendMessage(A, Q) {
            if (this.processingMessage = !0, !this.sentMetadata) this.sendMetadata(new eZ1.Metadata);
            this.responder.sendMessage(A, (B) => {
                if (this.processingMessage = !1, this.processingMetadata) this.pendingMessage = B, this.pendingMessageCallback = Q;
                else this.nextCall.sendMessage(B, Q)
            })
        }
        sendStatus(A) {
            this.responder.sendStatus(A, (Q) => {
                if (this.processingMetadata || this.processingMessage) this.pendingStatus = Q;
                else this.nextCall.sendStatus(Q)
            })
        }
        startRead() {
            this.nextCall.startRead()
        }
        getPeer() {
            return this.nextCall.getPeer()
        }
        getDeadline() {
            return this.nextCall.getDeadline()
        }
        getHost() {
            return this.nextCall.getHost()
        }
        getAuthContext() {
            return this.nextCall.getAuthContext()
        }
        getConnectionInfo() {
            return this.nextCall.getConnectionInfo()
        }
        getMetricsRecorder() {
            return this.nextCall.getMetricsRecorder()
        }
    }
    tU2.ServerInterceptingCall = rU2;
    var sU2 = "grpc-accept-encoding",
        cW0 = "grpc-encoding",
        dU2 = "grpc-message",
        pU2 = "grpc-status",
        pW0 = "grpc-timeout",
        sO5 = /(\d{1,8})\s*([HMSmun])/,
        tO5 = {
            H: 3600000,
            M: 60000,
            S: 1000,
            m: 1,
            u: 0.001,
            n: 0.000001
        },
        eO5 = {
            [sU2]: "identity,deflate,gzip",
            [cW0]: "identity"
        },
        cU2 = {
            [vVA.constants.HTTP2_HEADER_STATUS]: vVA.constants.HTTP_STATUS_OK,
            [vVA.constants.HTTP2_HEADER_CONTENT_TYPE]: "application/grpc+proto"
        },
        AM5 = {
            waitForTrailers: !0
        };
    class lW0 {
        constructor(A, Q, B, G, Z) {
            var Y, J;
            if (this.stream = A, this.callEventTracker = B, this.handler = G, this.listener = null, this.deadlineTimer = null, this.deadline = 1 / 0, this.maxSendMessageSize = iw.DEFAULT_MAX_SEND_MESSAGE_LENGTH, this.maxReceiveMessageSize = iw.DEFAULT_MAX_RECEIVE_MESSAGE_LENGTH, this.cancelled = !1, this.metadataSent = !1, this.wantTrailers = !1, this.cancelNotified = !1, this.incomingEncoding = "identity", this.readQueue = [], this.isReadPending = !1, this.receivedHalfClose = !1, this.streamEnded = !1, this.metricsRecorder = new mU2.PerRequestMetricRecorder, this.stream.once("error", (V) => {}), this.stream.once("close", () => {
                    var V;
                    if (F9A("Request to method " + ((V = this.handler) === null || V === void 0 ? void 0 : V.path) + " stream closed with rstCode " + this.stream.rstCode), this.callEventTracker && !this.streamEnded) this.streamEnded = !0, this.callEventTracker.onStreamEnd(!1), this.callEventTracker.onCallEnd({
                        code: iw.Status.CANCELLED,
                        details: "Stream closed before sending status",
                        metadata: null
                    });
                    this.notifyOnCancel()
                }), this.stream.on("data", (V) => {
                    this.handleDataFrame(V)
                }), this.stream.pause(), this.stream.on("end", () => {
                    this.handleEndEvent()
                }), "grpc.max_send_message_length" in Z) this.maxSendMessageSize = Z["grpc.max_send_message_length"];
            if ("grpc.max_receive_message_length" in Z) this.maxReceiveMessageSize = Z["grpc.max_receive_message_length"];
            this.host = (Y = Q[":authority"]) !== null && Y !== void 0 ? Y : Q.host, this.decoder = new aO5.StreamDecoder(this.maxReceiveMessageSize);
            let X = eZ1.Metadata.fromHttp2Headers(Q);
            if (lU2.isTracerEnabled(iU2)) F9A("Request to " + this.handler.path + " received headers " + JSON.stringify(X.toJSON()));
            let I = X.get(pW0);
            if (I.length > 0) this.handleTimeoutHeader(I[0]);
            let W = X.get(cW0);
            if (W.length > 0) this.incomingEncoding = W[0];
            X.remove(pW0), X.remove(cW0), X.remove(sU2), X.remove(vVA.constants.HTTP2_HEADER_ACCEPT_ENCODING), X.remove(vVA.constants.HTTP2_HEADER_TE), X.remove(vVA.constants.HTTP2_HEADER_CONTENT_TYPE), this.metadata = X;
            let K = (J = A.session) === null || J === void 0 ? void 0 : J.socket;
            this.connectionInfo = {
                localAddress: K === null || K === void 0 ? void 0 : K.localAddress,
                localPort: K === null || K === void 0 ? void 0 : K.localPort,
                remoteAddress: K === null || K === void 0 ? void 0 : K.remoteAddress,
                remotePort: K === null || K === void 0 ? void 0 : K.remotePort
            }, this.shouldSendMetrics = !!Z["grpc.server_call_metric_recording"]
        }
        handleTimeoutHeader(A) {
            let Q = A.toString().match(sO5);
            if (Q === null) {
                let Z = {
                    code: iw.Status.INTERNAL,
                    details: `Invalid ${pW0} value "${A}"`,
                    metadata: null
                };
                process.nextTick(() => {
                    this.sendStatus(Z)
                });
                return
            }
            let B = +Q[1] * tO5[Q[2]] | 0,
                G = new Date;
            this.deadline = G.setMilliseconds(G.getMilliseconds() + B), this.deadlineTimer = setTimeout(() => {
                let Z = {
                    code: iw.Status.DEADLINE_EXCEEDED,
                    details: "Deadline exceeded",
                    metadata: null
                };
                this.sendStatus(Z)
            }, B)
        }
        checkCancelled() {
            if (!this.cancelled && (this.stream.destroyed || this.stream.closed)) this.notifyOnCancel(), this.cancelled = !0;
            return this.cancelled
        }
        notifyOnCancel() {
            if (this.cancelNotified) return;
            if (this.cancelNotified = !0, this.cancelled = !0, process.nextTick(() => {
                    var A;
                    (A = this.listener) === null || A === void 0 || A.onCancel()
                }), this.deadlineTimer) clearTimeout(this.deadlineTimer);
            this.stream.resume()
        }
        maybeSendMetadata() {
            if (!this.metadataSent) this.sendMetadata(new eZ1.Metadata)
        }
        serializeMessage(A) {
            let Q = this.handler.serialize(A),
                B = Q.byteLength,
                G = Buffer.allocUnsafe(B + 5);
            return G.writeUInt8(0, 0), G.writeUInt32BE(B, 1), Q.copy(G, 5), G
        }
        decompressMessage(A, Q) {
            let B = A.subarray(5);
            if (Q === "identity") return B;
            else if (Q === "deflate" || Q === "gzip") {
                let G;
                if (Q === "deflate") G = uU2.createInflate();
                else G = uU2.createGunzip();
                return new Promise((Z, Y) => {
                    let J = 0,
                        X = [];
                    G.on("data", (I) => {
                        if (X.push(I), J += I.byteLength, this.maxReceiveMessageSize !== -1 && J > this.maxReceiveMessageSize) G.destroy(), Y({
                            code: iw.Status.RESOURCE_EXHAUSTED,
                            details: `Received message that decompresses to a size larger than ${this.maxReceiveMessageSize}`
                        })
                    }), G.on("end", () => {
                        Z(Buffer.concat(X))
                    }), G.write(B), G.end()
                })
            } else return Promise.reject({
                code: iw.Status.UNIMPLEMENTED,
                details: `Received message compressed with unsupported encoding "${Q}"`
            })
        }
        async decompressAndMaybePush(A) {
            if (A.type !== "COMPRESSED") throw Error(`Invalid queue entry type: ${A.type}`);
            let B = A.compressedMessage.readUInt8(0) === 1 ? this.incomingEncoding : "identity",
                G;
            try {
                G = await this.decompressMessage(A.compressedMessage, B)
            } catch (Z) {
                this.sendStatus(Z);
                return
            }
            try {
                A.parsedMessage = this.handler.deserialize(G)
            } catch (Z) {
                this.sendStatus({
                    code: iw.Status.INTERNAL,
                    details: `Error deserializing request: ${Z.message}`
                });
                return
            }
            A.type = "READABLE", this.maybePushNextMessage()
        }
        maybePushNextMessage() {
            if (this.listener && this.isReadPending && this.readQueue.length > 0 && this.readQueue[0].type !== "COMPRESSED") {
                this.isReadPending = !1;
                let A = this.readQueue.shift();
                if (A.type === "READABLE") this.listener.onReceiveMessage(A.parsedMessage);
                else this.listener.onReceiveHalfClose()
            }
        }
        handleDataFrame(A) {
            var Q;
            if (this.checkCancelled()) return;
            F9A("Request to " + this.handler.path + " received data frame of size " + A.length);
            let B;
            try {
                B = this.decoder.write(A)
            } catch (G) {
                this.sendStatus({
                    code: iw.Status.RESOURCE_EXHAUSTED,
                    details: G.message
                });
                return
            }
            for (let G of B) {
                this.stream.pause();
                let Z = {
                    type: "COMPRESSED",
                    compressedMessage: G,
                    parsedMessage: null
                };
                this.readQueue.push(Z), this.decompressAndMaybePush(Z), (Q = this.callEventTracker) === null || Q === void 0 || Q.addMessageReceived()
            }
        }
        handleEndEvent() {
            this.readQueue.push({
                type: "HALF_CLOSE",
                compressedMessage: null,
                parsedMessage: null
            }), this.receivedHalfClose = !0, this.maybePushNextMessage()
        }
        start(A) {
            if (F9A("Request to " + this.handler.path + " start called"), this.checkCancelled()) return;
            this.listener = A, A.onReceiveMetadata(this.metadata)
        }
        sendMetadata(A) {
            if (this.checkCancelled()) return;
            if (this.metadataSent) return;
            this.metadataSent = !0;
            let Q = A ? A.toHttp2Headers() : null,
                B = Object.assign(Object.assign(Object.assign({}, cU2), eO5), Q);
            this.stream.respond(B, AM5)
        }
        sendMessage(A, Q) {
            if (this.checkCancelled()) return;
            let B;
            try {
                B = this.serializeMessage(A)
            } catch (G) {
                this.sendStatus({
                    code: iw.Status.INTERNAL,
                    details: `Error serializing response: ${(0,gU2.getErrorMessage)(G)}`,
                    metadata: null
                });
                return
            }
            if (this.maxSendMessageSize !== -1 && B.length - 5 > this.maxSendMessageSize) {
                this.sendStatus({
                    code: iw.Status.RESOURCE_EXHAUSTED,
                    details: `Sent message larger than max (${B.length} vs. ${this.maxSendMessageSize})`,
                    metadata: null
                });
                return
            }
            this.maybeSendMetadata(), F9A("Request to " + this.handler.path + " sent data frame of size " + B.length), this.stream.write(B, (G) => {
                var Z;
                if (G) {
                    this.sendStatus({
                        code: iw.Status.INTERNAL,
                        details: `Error writing message: ${(0,gU2.getErrorMessage)(G)}`,
                        metadata: null
                    });
                    return
                }(Z = this.callEventTracker) === null || Z === void 0 || Z.addMessageSent(), Q()
            })
        }
        sendStatus(A) {
            var Q, B, G;
            if (this.checkCancelled()) return;
            F9A("Request to method " + ((Q = this.handler) === null || Q === void 0 ? void 0 : Q.path) + " ended with status code: " + iw.Status[A.code] + " details: " + A.details);
            let Z = (G = (B = A.metadata) === null || B === void 0 ? void 0 : B.clone()) !== null && G !== void 0 ? G : new eZ1.Metadata;
            if (this.shouldSendMetrics) Z.set(mU2.GRPC_METRICS_HEADER, this.metricsRecorder.serialize());
            if (this.metadataSent)
                if (!this.wantTrailers) this.wantTrailers = !0, this.stream.once("wantTrailers", () => {
                    if (this.callEventTracker && !this.streamEnded) this.streamEnded = !0, this.callEventTracker.onStreamEnd(!0), this.callEventTracker.onCallEnd(A);
                    let Y = Object.assign({
                        [pU2]: A.code,
                        [dU2]: encodeURI(A.details)
                    }, Z.toHttp2Headers());
                    this.stream.sendTrailers(Y), this.notifyOnCancel()
                }), this.stream.end();
                else this.notifyOnCancel();
            else {
                if (this.callEventTracker && !this.streamEnded) this.streamEnded = !0, this.callEventTracker.onStreamEnd(!0), this.callEventTracker.onCallEnd(A);
                let Y = Object.assign(Object.assign({
                    [pU2]: A.code,
                    [dU2]: encodeURI(A.details)
                }, cU2), Z.toHttp2Headers());
                this.stream.respond(Y, {
                    endStream: !0
                }), this.notifyOnCancel()
            }
        }
        startRead() {
            if (F9A("Request to " + this.handler.path + " startRead called"), this.checkCancelled()) return;
            if (this.isReadPending = !0, this.readQueue.length === 0) {
                if (!this.receivedHalfClose) this.stream.resume()
            } else this.maybePushNextMessage()
        }
        getPeer() {
            var A;
            let Q = (A = this.stream.session) === null || A === void 0 ? void 0 : A.socket;
            if (Q === null || Q === void 0 ? void 0 : Q.remoteAddress)
                if (Q.remotePort) return `${Q.remoteAddress}:${Q.remotePort}`;
                else return Q.remoteAddress;
            else return "unknown"
        }
        getDeadline() {
            return this.deadline
        }
        getHost() {
            return this.host
        }
        getAuthContext() {
            var A;
            if (((A = this.stream.session) === null || A === void 0 ? void 0 : A.socket) instanceof oO5.TLSSocket) {
                let Q = this.stream.session.socket.getPeerCertificate();
                return {
                    transportSecurityType: "ssl",
                    sslPeerCertificate: Q.raw ? Q : void 0
                }
            } else return {}
        }
        getConnectionInfo() {
            return this.connectionInfo
        }
        getMetricsRecorder() {
            return this.metricsRecorder
        }
    }
    tU2.BaseServerInterceptingCall = lW0;

    function QM5(A, Q, B, G, Z, Y) {
        let J = {
                path: Z.path,
                requestStream: Z.type === "clientStream" || Z.type === "bidi",
                responseStream: Z.type === "serverStream" || Z.type === "bidi",
                requestDeserialize: Z.deserialize,
                responseSerialize: Z.serialize
            },
            X = new lW0(Q, B, G, Z, Y);
        return A.reduce((I, W) => {
            return W(J, I)
        }, X)
    }
});
