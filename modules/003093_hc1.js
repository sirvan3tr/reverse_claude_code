var hc1 = U((XZG, MXB) => {
    var {
        Duplex: JZG
    } = LA("stream"), {
        randomFillSync: xr8
    } = LA("crypto"), LXB = jNA(), {
        EMPTY_BUFFER: yr8,
        kWebSocket: vr8,
        NOOP: kr8
    } = Og(), {
        isBlob: HYA,
        isValidStatusCode: br8
    } = VYA(), {
        mask: OXB,
        toBuffer: n1A
    } = RNA(), yM = Symbol("kByteLength"), fr8 = Buffer.alloc(4), a1A, DYA = 8192, QT = 0, hr8 = 1, gr8 = 2;
    class Ni {
        constructor(A, Q, B) {
            if (this._extensions = Q || {}, B) this._generateMask = B, this._maskBuffer = Buffer.alloc(4);
            this._socket = A, this._firstFragment = !0, this._compress = !1, this._bufferedBytes = 0, this._queue = [], this._state = QT, this.onerror = kr8, this[vr8] = void 0
        }
        static frame(A, Q) {
            let B, G = !1,
                Z = 2,
                Y = !1;
            if (Q.mask) {
                if (B = Q.maskBuffer || fr8, Q.generateMask) Q.generateMask(B);
                else {
                    if (DYA === 8192) {
                        if (a1A === void 0) a1A = Buffer.alloc(8192);
                        xr8(a1A, 0, 8192), DYA = 0
                    }
                    B[0] = a1A[DYA++], B[1] = a1A[DYA++], B[2] = a1A[DYA++], B[3] = a1A[DYA++]
                }
                Y = (B[0] | B[1] | B[2] | B[3]) === 0, Z = 6
            }
            let J;
            if (typeof A === "string")
                if ((!Q.mask || Y) && Q[yM] !== void 0) J = Q[yM];
                else A = Buffer.from(A), J = A.length;
            else J = A.length, G = Q.mask && Q.readOnly && !Y;
            let X = J;
            if (J >= 65536) Z += 8, X = 127;
            else if (J > 125) Z += 2, X = 126;
            let I = Buffer.allocUnsafe(G ? J + Z : Z);
            if (I[0] = Q.fin ? Q.opcode | 128 : Q.opcode, Q.rsv1) I[0] |= 64;
            if (I[1] = X, X === 126) I.writeUInt16BE(J, 2);
            else if (X === 127) I[2] = I[3] = 0, I.writeUIntBE(J, 4, 6);
            if (!Q.mask) return [I, A];
            if (I[1] |= 128, I[Z - 4] = B[0], I[Z - 3] = B[1], I[Z - 2] = B[2], I[Z - 1] = B[3], Y) return [I, A];
            if (G) return OXB(A, B, I, Z, J), [I];
            return OXB(A, B, A, 0, J), [I, A]
        }
        close(A, Q, B, G) {
            let Z;
            if (A === void 0) Z = yr8;
            else if (typeof A !== "number" || !br8(A)) throw TypeError("First argument must be a valid error code number");
            else if (Q === void 0 || !Q.length) Z = Buffer.allocUnsafe(2), Z.writeUInt16BE(A, 0);
            else {
                let J = Buffer.byteLength(Q);
                if (J > 123) throw RangeError("The message must not be greater than 123 bytes");
                if (Z = Buffer.allocUnsafe(2 + J), Z.writeUInt16BE(A, 0), typeof Q === "string") Z.write(Q, 2);
                else Z.set(Q, 2)
            }
            let Y = {
                [yM]: Z.length,
                fin: !0,
                generateMask: this._generateMask,
                mask: B,
                maskBuffer: this._maskBuffer,
                opcode: 8,
                readOnly: !1,
                rsv1: !1
            };
            if (this._state !== QT) this.enqueue([this.dispatch, Z, !1, Y, G]);
            else this.sendFrame(Ni.frame(Z, Y), G)
        }
        ping(A, Q, B) {
            let G, Z;
            if (typeof A === "string") G = Buffer.byteLength(A), Z = !1;
            else if (HYA(A)) G = A.size, Z = !1;
            else A = n1A(A), G = A.length, Z = n1A.readOnly;
            if (G > 125) throw RangeError("The data size must not be greater than 125 bytes");
            let Y = {
                [yM]: G,
                fin: !0,
                generateMask: this._generateMask,
                mask: Q,
                maskBuffer: this._maskBuffer,
                opcode: 9,
                readOnly: Z,
                rsv1: !1
            };
            if (HYA(A))
                if (this._state !== QT) this.enqueue([this.getBlobData, A, !1, Y, B]);
                else this.getBlobData(A, !1, Y, B);
            else if (this._state !== QT) this.enqueue([this.dispatch, A, !1, Y, B]);
            else this.sendFrame(Ni.frame(A, Y), B)
        }
        pong(A, Q, B) {
            let G, Z;
            if (typeof A === "string") G = Buffer.byteLength(A), Z = !1;
            else if (HYA(A)) G = A.size, Z = !1;
            else A = n1A(A), G = A.length, Z = n1A.readOnly;
            if (G > 125) throw RangeError("The data size must not be greater than 125 bytes");
            let Y = {
                [yM]: G,
                fin: !0,
                generateMask: this._generateMask,
                mask: Q,
                maskBuffer: this._maskBuffer,
                opcode: 10,
                readOnly: Z,
                rsv1: !1
            };
            if (HYA(A))
                if (this._state !== QT) this.enqueue([this.getBlobData, A, !1, Y, B]);
                else this.getBlobData(A, !1, Y, B);
            else if (this._state !== QT) this.enqueue([this.dispatch, A, !1, Y, B]);
            else this.sendFrame(Ni.frame(A, Y), B)
        }
        send(A, Q, B) {
            let G = this._extensions[LXB.extensionName],
                Z = Q.binary ? 2 : 1,
                Y = Q.compress,
                J, X;
            if (typeof A === "string") J = Buffer.byteLength(A), X = !1;
            else if (HYA(A)) J = A.size, X = !1;
            else A = n1A(A), J = A.length, X = n1A.readOnly;
            if (this._firstFragment) {
                if (this._firstFragment = !1, Y && G && G.params[G._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) Y = J >= G._threshold;
                this._compress = Y
            } else Y = !1, Z = 0;
            if (Q.fin) this._firstFragment = !0;
            let I = {
                [yM]: J,
                fin: Q.fin,
                generateMask: this._generateMask,
                mask: Q.mask,
                maskBuffer: this._maskBuffer,
                opcode: Z,
                readOnly: X,
                rsv1: Y
            };
            if (HYA(A))
                if (this._state !== QT) this.enqueue([this.getBlobData, A, this._compress, I, B]);
                else this.getBlobData(A, this._compress, I, B);
            else if (this._state !== QT) this.enqueue([this.dispatch, A, this._compress, I, B]);
            else this.dispatch(A, this._compress, I, B)
        }
        getBlobData(A, Q, B, G) {
            this._bufferedBytes += B[yM], this._state = gr8, A.arrayBuffer().then((Z) => {
                if (this._socket.destroyed) {
                    let J = Error("The socket was closed while the blob was being read");
                    process.nextTick(fc1, this, J, G);
                    return
                }
                this._bufferedBytes -= B[yM];
                let Y = n1A(Z);
                if (!Q) this._state = QT, this.sendFrame(Ni.frame(Y, B), G), this.dequeue();
                else this.dispatch(Y, Q, B, G)
            }).catch((Z) => {
                process.nextTick(ur8, this, Z, G)
            })
        }
        dispatch(A, Q, B, G) {
            if (!Q) {
                this.sendFrame(Ni.frame(A, B), G);
                return
            }
            let Z = this._extensions[LXB.extensionName];
            this._bufferedBytes += B[yM], this._state = hr8, Z.compress(A, B.fin, (Y, J) => {
                if (this._socket.destroyed) {
                    let X = Error("The socket was closed while data was being compressed");
                    fc1(this, X, G);
                    return
                }
                this._bufferedBytes -= B[yM], this._state = QT, B.readOnly = !1, this.sendFrame(Ni.frame(J, B), G), this.dequeue()
            })
        }
        dequeue() {
            while (this._state === QT && this._queue.length) {
                let A = this._queue.shift();
                this._bufferedBytes -= A[3][yM], Reflect.apply(A[0], this, A.slice(1))
            }
        }
        enqueue(A) {
            this._bufferedBytes += A[3][yM], this._queue.push(A)
        }
        sendFrame(A, Q) {
            if (A.length === 2) this._socket.cork(), this._socket.write(A[0]), this._socket.write(A[1], Q), this._socket.uncork();
            else this._socket.write(A[0], Q)
        }
    }
    MXB.exports = Ni;

    function fc1(A, Q, B) {
        if (typeof B === "function") B(Q);
        for (let G = 0; G < A._queue.length; G++) {
            let Z = A._queue[G],
                Y = Z[Z.length - 1];
            if (typeof Y === "function") Y(Q)
        }
    }

    function ur8(A, Q, B) {
        fc1(A, Q, B), A.onerror(Q)
    }
});
