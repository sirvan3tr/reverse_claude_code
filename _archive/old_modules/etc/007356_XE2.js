var XE2 = U((YE2) => {
    Object.defineProperty(YE2, "__esModule", {
        value: !0
    });
    YE2.ClientDuplexStreamImpl = YE2.ClientWritableStreamImpl = YE2.ClientReadableStreamImpl = YE2.ClientUnaryCallImpl = void 0;
    YE2.callErrorFromStatus = G$5;
    var B$5 = LA("events"),
        XI0 = LA("stream"),
        dSA = E3();

    function G$5(A, Q) {
        let B = `${A.code} ${dSA.Status[A.code]}: ${A.details}`,
            Z = `${Error(B).stack}
for call at
${Q}`;
        return Object.assign(Error(B), A, {
            stack: Z
        })
    }
    class QE2 extends B$5.EventEmitter {
        constructor() {
            super()
        }
        cancel() {
            var A;
            (A = this.call) === null || A === void 0 || A.cancelWithStatus(dSA.Status.CANCELLED, "Cancelled on client")
        }
        getPeer() {
            var A, Q;
            return (Q = (A = this.call) === null || A === void 0 ? void 0 : A.getPeer()) !== null && Q !== void 0 ? Q : "unknown"
        }
        getAuthContext() {
            var A, Q;
            return (Q = (A = this.call) === null || A === void 0 ? void 0 : A.getAuthContext()) !== null && Q !== void 0 ? Q : null
        }
    }
    YE2.ClientUnaryCallImpl = QE2;
    class BE2 extends XI0.Readable {
        constructor(A) {
            super({
                objectMode: !0
            });
            this.deserialize = A
        }
        cancel() {
            var A;
            (A = this.call) === null || A === void 0 || A.cancelWithStatus(dSA.Status.CANCELLED, "Cancelled on client")
        }
        getPeer() {
            var A, Q;
            return (Q = (A = this.call) === null || A === void 0 ? void 0 : A.getPeer()) !== null && Q !== void 0 ? Q : "unknown"
        }
        getAuthContext() {
            var A, Q;
            return (Q = (A = this.call) === null || A === void 0 ? void 0 : A.getAuthContext()) !== null && Q !== void 0 ? Q : null
        }
        _read(A) {
            var Q;
            (Q = this.call) === null || Q === void 0 || Q.startRead()
        }
    }
    YE2.ClientReadableStreamImpl = BE2;
    class GE2 extends XI0.Writable {
        constructor(A) {
            super({
                objectMode: !0
            });
            this.serialize = A
        }
        cancel() {
            var A;
            (A = this.call) === null || A === void 0 || A.cancelWithStatus(dSA.Status.CANCELLED, "Cancelled on client")
        }
        getPeer() {
            var A, Q;
            return (Q = (A = this.call) === null || A === void 0 ? void 0 : A.getPeer()) !== null && Q !== void 0 ? Q : "unknown"
        }
        getAuthContext() {
            var A, Q;
            return (Q = (A = this.call) === null || A === void 0 ? void 0 : A.getAuthContext()) !== null && Q !== void 0 ? Q : null
        }
        _write(A, Q, B) {
            var G;
            let Z = {
                    callback: B
                },
                Y = Number(Q);
            if (!Number.isNaN(Y)) Z.flags = Y;
            (G = this.call) === null || G === void 0 || G.sendMessageWithContext(Z, A)
        }
        _final(A) {
            var Q;
            (Q = this.call) === null || Q === void 0 || Q.halfClose(), A()
        }
    }
    YE2.ClientWritableStreamImpl = GE2;
    class ZE2 extends XI0.Duplex {
        constructor(A, Q) {
            super({
                objectMode: !0
            });
            this.serialize = A, this.deserialize = Q
        }
        cancel() {
            var A;
            (A = this.call) === null || A === void 0 || A.cancelWithStatus(dSA.Status.CANCELLED, "Cancelled on client")
        }
        getPeer() {
            var A, Q;
            return (Q = (A = this.call) === null || A === void 0 ? void 0 : A.getPeer()) !== null && Q !== void 0 ? Q : "unknown"
        }
        getAuthContext() {
            var A, Q;
            return (Q = (A = this.call) === null || A === void 0 ? void 0 : A.getAuthContext()) !== null && Q !== void 0 ? Q : null
        }
        _read(A) {
            var Q;
            (Q = this.call) === null || Q === void 0 || Q.startRead()
        }
        _write(A, Q, B) {
            var G;
            let Z = {
                    callback: B
                },
                Y = Number(Q);
            if (!Number.isNaN(Y)) Z.flags = Y;
            (G = this.call) === null || G === void 0 || G.sendMessageWithContext(Z, A)
        }
        _final(A) {
            var Q;
            (Q = this.call) === null || Q === void 0 || Q.halfClose(), A()
        }
    }
    YE2.ClientDuplexStreamImpl = ZE2
});
