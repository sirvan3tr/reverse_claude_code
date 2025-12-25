var NU2 = U((wU2) => {
    Object.defineProperty(wU2, "__esModule", {
        value: !0
    });
    wU2.ServerDuplexStreamImpl = wU2.ServerWritableStreamImpl = wU2.ServerReadableStreamImpl = wU2.ServerUnaryCallImpl = void 0;
    wU2.serverErrorToStatus = bW0;
    var HO5 = LA("events"),
        vW0 = LA("stream"),
        kW0 = E3(),
        EU2 = JD();

    function bW0(A, Q) {
        var B;
        let G = {
            code: kW0.Status.UNKNOWN,
            details: "message" in A ? A.message : "Unknown Error",
            metadata: (B = Q !== null && Q !== void 0 ? Q : A.metadata) !== null && B !== void 0 ? B : null
        };
        if ("code" in A && typeof A.code === "number" && Number.isInteger(A.code)) {
            if (G.code = A.code, "details" in A && typeof A.details === "string") G.details = A.details
        }
        return G
    }
    class zU2 extends HO5.EventEmitter {
        constructor(A, Q, B, G) {
            super();
            this.path = A, this.call = Q, this.metadata = B, this.request = G, this.cancelled = !1
        }
        getPeer() {
            return this.call.getPeer()
        }
        sendMetadata(A) {
            this.call.sendMetadata(A)
        }
        getDeadline() {
            return this.call.getDeadline()
        }
        getPath() {
            return this.path
        }
        getHost() {
            return this.call.getHost()
        }
        getAuthContext() {
            return this.call.getAuthContext()
        }
        getMetricsRecorder() {
            return this.call.getMetricsRecorder()
        }
    }
    wU2.ServerUnaryCallImpl = zU2;
    class CU2 extends vW0.Readable {
        constructor(A, Q, B) {
            super({
                objectMode: !0
            });
            this.path = A, this.call = Q, this.metadata = B, this.cancelled = !1
        }
        _read(A) {
            this.call.startRead()
        }
        getPeer() {
            return this.call.getPeer()
        }
        sendMetadata(A) {
            this.call.sendMetadata(A)
        }
        getDeadline() {
            return this.call.getDeadline()
        }
        getPath() {
            return this.path
        }
        getHost() {
            return this.call.getHost()
        }
        getAuthContext() {
            return this.call.getAuthContext()
        }
        getMetricsRecorder() {
            return this.call.getMetricsRecorder()
        }
    }
    wU2.ServerReadableStreamImpl = CU2;
    class $U2 extends vW0.Writable {
        constructor(A, Q, B, G) {
            super({
                objectMode: !0
            });
            this.path = A, this.call = Q, this.metadata = B, this.request = G, this.pendingStatus = {
                code: kW0.Status.OK,
                details: "OK"
            }, this.cancelled = !1, this.trailingMetadata = new EU2.Metadata, this.on("error", (Z) => {
                this.pendingStatus = bW0(Z), this.end()
            })
        }
        getPeer() {
            return this.call.getPeer()
        }
        sendMetadata(A) {
            this.call.sendMetadata(A)
        }
        getDeadline() {
            return this.call.getDeadline()
        }
        getPath() {
            return this.path
        }
        getHost() {
            return this.call.getHost()
        }
        getAuthContext() {
            return this.call.getAuthContext()
        }
        getMetricsRecorder() {
            return this.call.getMetricsRecorder()
        }
        _write(A, Q, B) {
            this.call.sendMessage(A, B)
        }
        _final(A) {
            var Q;
            A(null), this.call.sendStatus(Object.assign(Object.assign({}, this.pendingStatus), {
                metadata: (Q = this.pendingStatus.metadata) !== null && Q !== void 0 ? Q : this.trailingMetadata
            }))
        }
        end(A) {
            if (A) this.trailingMetadata = A;
            return super.end()
        }
    }
    wU2.ServerWritableStreamImpl = $U2;
    class UU2 extends vW0.Duplex {
        constructor(A, Q, B) {
            super({
                objectMode: !0
            });
            this.path = A, this.call = Q, this.metadata = B, this.pendingStatus = {
                code: kW0.Status.OK,
                details: "OK"
            }, this.cancelled = !1, this.trailingMetadata = new EU2.Metadata, this.on("error", (G) => {
                this.pendingStatus = bW0(G), this.end()
            })
        }
        getPeer() {
            return this.call.getPeer()
        }
        sendMetadata(A) {
            this.call.sendMetadata(A)
        }
        getDeadline() {
            return this.call.getDeadline()
        }
        getPath() {
            return this.path
        }
        getHost() {
            return this.call.getHost()
        }
        getAuthContext() {
            return this.call.getAuthContext()
        }
        getMetricsRecorder() {
            return this.call.getMetricsRecorder()
        }
        _read(A) {
            this.call.startRead()
        }
        _write(A, Q, B) {
            this.call.sendMessage(A, B)
        }
        _final(A) {
            var Q;
            A(null), this.call.sendStatus(Object.assign(Object.assign({}, this.pendingStatus), {
                metadata: (Q = this.pendingStatus.metadata) !== null && Q !== void 0 ? Q : this.trailingMetadata
            }))
        }
        end(A) {
            if (A) this.trailingMetadata = A;
            return super.end()
        }
    }
    wU2.ServerDuplexStreamImpl = UU2
});
