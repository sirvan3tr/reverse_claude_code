var T$2 = U((_$2) => {
    Object.defineProperty(_$2, "__esModule", {
        value: !0
    });
    _$2.Http2SubchannelCall = void 0;
    var sm = LA("http2"),
        QL5 = LA("os"),
        LZ = E3(),
        tm = JD(),
        BL5 = OW0(),
        GL5 = eZ(),
        ZL5 = E3(),
        YL5 = "subchannel_call";

    function JL5(A) {
        for (let [Q, B] of Object.entries(QL5.constants.errno))
            if (B === A) return Q;
        return "Unknown system error " + A
    }

    function MW0(A) {
        let Q = `Received HTTP status code ${A}`,
            B;
        switch (A) {
            case 400:
                B = LZ.Status.INTERNAL;
                break;
            case 401:
                B = LZ.Status.UNAUTHENTICATED;
                break;
            case 403:
                B = LZ.Status.PERMISSION_DENIED;
                break;
            case 404:
                B = LZ.Status.UNIMPLEMENTED;
                break;
            case 429:
            case 502:
            case 503:
            case 504:
                B = LZ.Status.UNAVAILABLE;
                break;
            default:
                B = LZ.Status.UNKNOWN
        }
        return {
            code: B,
            details: Q,
            metadata: new tm.Metadata
        }
    }
    class R$2 {
        constructor(A, Q, B, G, Z) {
            var Y;
            this.http2Stream = A, this.callEventTracker = Q, this.listener = B, this.transport = G, this.callId = Z, this.isReadFilterPending = !1, this.isPushPending = !1, this.canPush = !1, this.readsClosed = !1, this.statusOutput = !1, this.unpushedReadMessages = [], this.finalStatus = null, this.internalError = null, this.serverEndedCall = !1, this.connectionDropped = !1;
            let J = (Y = G.getOptions()["grpc.max_receive_message_length"]) !== null && Y !== void 0 ? Y : LZ.DEFAULT_MAX_RECEIVE_MESSAGE_LENGTH;
            this.decoder = new BL5.StreamDecoder(J), A.on("response", (X, I) => {
                let W = "";
                for (let K of Object.keys(X)) W += "\t\t" + K + ": " + X[K] + `
`;
                if (this.trace(`Received server headers:
` + W), this.httpStatusCode = X[":status"], I & sm.constants.NGHTTP2_FLAG_END_STREAM) this.handleTrailers(X);
                else {
                    let K;
                    try {
                        K = tm.Metadata.fromHttp2Headers(X)
                    } catch (V) {
                        this.endCall({
                            code: LZ.Status.UNKNOWN,
                            details: V.message,
                            metadata: new tm.Metadata
                        });
                        return
                    }
                    this.listener.onReceiveMetadata(K)
                }
            }), A.on("trailers", (X) => {
                this.handleTrailers(X)
            }), A.on("data", (X) => {
                if (this.statusOutput) return;
                this.trace("receive HTTP/2 data frame of length " + X.length);
                let I;
                try {
                    I = this.decoder.write(X)
                } catch (W) {
                    if (this.httpStatusCode !== void 0 && this.httpStatusCode !== 200) {
                        let K = MW0(this.httpStatusCode);
                        this.cancelWithStatus(K.code, K.details)
                    } else this.cancelWithStatus(LZ.Status.RESOURCE_EXHAUSTED, W.message);
                    return
                }
                for (let W of I) this.trace("parsed message of length " + W.length), this.callEventTracker.addMessageReceived(), this.tryPush(W)
            }), A.on("end", () => {
                this.readsClosed = !0, this.maybeOutputStatus()
            }), A.on("close", () => {
                this.serverEndedCall = !0, process.nextTick(() => {
                    var X;
                    if (this.trace("HTTP/2 stream closed with code " + A.rstCode), ((X = this.finalStatus) === null || X === void 0 ? void 0 : X.code) === LZ.Status.OK) return;
                    let I, W = "";
                    switch (A.rstCode) {
                        case sm.constants.NGHTTP2_NO_ERROR:
                            if (this.finalStatus !== null) return;
                            if (this.httpStatusCode && this.httpStatusCode !== 200) {
                                let K = MW0(this.httpStatusCode);
                                I = K.code, W = K.details
                            } else I = LZ.Status.INTERNAL, W = `Received RST_STREAM with code ${A.rstCode} (Call ended without gRPC status)`;
                            break;
                        case sm.constants.NGHTTP2_REFUSED_STREAM:
                            I = LZ.Status.UNAVAILABLE, W = "Stream refused by server";
                            break;
                        case sm.constants.NGHTTP2_CANCEL:
                            if (this.connectionDropped) I = LZ.Status.UNAVAILABLE, W = "Connection dropped";
                            else I = LZ.Status.CANCELLED, W = "Call cancelled";
                            break;
                        case sm.constants.NGHTTP2_ENHANCE_YOUR_CALM:
                            I = LZ.Status.RESOURCE_EXHAUSTED, W = "Bandwidth exhausted or memory limit exceeded";
                            break;
                        case sm.constants.NGHTTP2_INADEQUATE_SECURITY:
                            I = LZ.Status.PERMISSION_DENIED, W = "Protocol not secure enough";
                            break;
                        case sm.constants.NGHTTP2_INTERNAL_ERROR:
                            if (I = LZ.Status.INTERNAL, this.internalError === null) W = `Received RST_STREAM with code ${A.rstCode} (Internal server error)`;
                            else if (this.internalError.code === "ECONNRESET" || this.internalError.code === "ETIMEDOUT") I = LZ.Status.UNAVAILABLE, W = this.internalError.message;
                            else W = `Received RST_STREAM with code ${A.rstCode} triggered by internal client error: ${this.internalError.message}`;
                            break;
                        default:
                            I = LZ.Status.INTERNAL, W = `Received RST_STREAM with code ${A.rstCode}`
                    }
                    this.endCall({
                        code: I,
                        details: W,
                        metadata: new tm.Metadata,
                        rstCode: A.rstCode
                    })
                })
            }), A.on("error", (X) => {
                if (X.code !== "ERR_HTTP2_STREAM_ERROR") this.trace("Node error event: message=" + X.message + " code=" + X.code + " errno=" + JL5(X.errno) + " syscall=" + X.syscall), this.internalError = X;
                this.callEventTracker.onStreamEnd(!1)
            })
        }
        getDeadlineInfo() {
            return [`remote_addr=${this.getPeer()}`]
        }
        onDisconnect() {
            this.connectionDropped = !0, setImmediate(() => {
                this.endCall({
                    code: LZ.Status.UNAVAILABLE,
                    details: "Connection dropped",
                    metadata: new tm.Metadata
                })
            })
        }
        outputStatus() {
            if (!this.statusOutput) this.statusOutput = !0, this.trace("ended with status: code=" + this.finalStatus.code + ' details="' + this.finalStatus.details + '"'), this.callEventTracker.onCallEnd(this.finalStatus), process.nextTick(() => {
                this.listener.onReceiveStatus(this.finalStatus)
            }), this.http2Stream.resume()
        }
        trace(A) {
            GL5.trace(ZL5.LogVerbosity.DEBUG, YL5, "[" + this.callId + "] " + A)
        }
        endCall(A) {
            if (this.finalStatus === null || this.finalStatus.code === LZ.Status.OK) this.finalStatus = A, this.maybeOutputStatus();
            this.destroyHttp2Stream()
        }
        maybeOutputStatus() {
            if (this.finalStatus !== null) {
                if (this.finalStatus.code !== LZ.Status.OK || this.readsClosed && this.unpushedReadMessages.length === 0 && !this.isReadFilterPending && !this.isPushPending) this.outputStatus()
            }
        }
        push(A) {
            this.trace("pushing to reader message of length " + (A instanceof Buffer ? A.length : null)), this.canPush = !1, this.isPushPending = !0, process.nextTick(() => {
                if (this.isPushPending = !1, this.statusOutput) return;
                this.listener.onReceiveMessage(A), this.maybeOutputStatus()
            })
        }
        tryPush(A) {
            if (this.canPush) this.http2Stream.pause(), this.push(A);
            else this.trace("unpushedReadMessages.push message of length " + A.length), this.unpushedReadMessages.push(A)
        }
        handleTrailers(A) {
            this.serverEndedCall = !0, this.callEventTracker.onStreamEnd(!0);
            let Q = "";
            for (let Y of Object.keys(A)) Q += "\t\t" + Y + ": " + A[Y] + `
`;
            this.trace(`Received server trailers:
` + Q);
            let B;
            try {
                B = tm.Metadata.fromHttp2Headers(A)
            } catch (Y) {
                B = new tm.Metadata
            }
            let G = B.getMap(),
                Z;
            if (typeof G["grpc-status"] === "string") {
                let Y = Number(G["grpc-status"]);
                this.trace("received status code " + Y + " from server"), B.remove("grpc-status");
                let J = "";
                if (typeof G["grpc-message"] === "string") {
                    try {
                        J = decodeURI(G["grpc-message"])
                    } catch (X) {
                        J = G["grpc-message"]
                    }
                    B.remove("grpc-message"), this.trace('received status details string "' + J + '" from server')
                }
                Z = {
                    code: Y,
                    details: J,
                    metadata: B
                }
            } else if (this.httpStatusCode) Z = MW0(this.httpStatusCode), Z.metadata = B;
            else Z = {
                code: LZ.Status.UNKNOWN,
                details: "No status information received",
                metadata: B
            };
            this.endCall(Z)
        }
        destroyHttp2Stream() {
            var A;
            if (this.http2Stream.destroyed) return;
            if (this.serverEndedCall) this.http2Stream.end();
            else {
                let Q;
                if (((A = this.finalStatus) === null || A === void 0 ? void 0 : A.code) === LZ.Status.OK) Q = sm.constants.NGHTTP2_NO_ERROR;
                else Q = sm.constants.NGHTTP2_CANCEL;
                this.trace("close http2 stream with code " + Q), this.http2Stream.close(Q)
            }
        }
        cancelWithStatus(A, Q) {
            this.trace("cancelWithStatus code: " + A + ' details: "' + Q + '"'), this.endCall({
                code: A,
                details: Q,
                metadata: new tm.Metadata
            })
        }
        getStatus() {
            return this.finalStatus
        }
        getPeer() {
            return this.transport.getPeerName()
        }
        getCallNumber() {
            return this.callId
        }
        getAuthContext() {
            return this.transport.getAuthContext()
        }
        startRead() {
            if (this.finalStatus !== null && this.finalStatus.code !== LZ.Status.OK) {
                this.readsClosed = !0, this.maybeOutputStatus();
                return
            }
            if (this.canPush = !0, this.unpushedReadMessages.length > 0) {
                let A = this.unpushedReadMessages.shift();
                this.push(A);
                return
            }
            this.http2Stream.resume()
        }
        sendMessageWithContext(A, Q) {
            this.trace("write() called with message of length " + Q.length);
            let B = (G) => {
                process.nextTick(() => {
                    var Z;
                    let Y = LZ.Status.UNAVAILABLE;
                    if ((G === null || G === void 0 ? void 0 : G.code) === "ERR_STREAM_WRITE_AFTER_END") Y = LZ.Status.INTERNAL;
                    if (G) this.cancelWithStatus(Y, `Write error: ${G.message}`);
                    (Z = A.callback) === null || Z === void 0 || Z.call(A)
                })
            };
            this.trace("sending data chunk of length " + Q.length), this.callEventTracker.addMessageSent();
            try {
                this.http2Stream.write(Q, B)
            } catch (G) {
                this.endCall({
                    code: LZ.Status.UNAVAILABLE,
                    details: `Write failed with error ${G.message}`,
                    metadata: new tm.Metadata
                })
            }
        }
        halfClose() {
            this.trace("end() called"), this.trace("calling end() on HTTP/2 stream"), this.http2Stream.end()
        }
    }
    _$2.Http2SubchannelCall = R$2
});
