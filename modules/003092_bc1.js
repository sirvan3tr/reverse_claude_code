var bc1 = U((YZG, NXB) => {
    var {
        Writable: Mr8
    } = LA("stream"), $XB = jNA(), {
        BINARY_TYPES: Rr8,
        EMPTY_BUFFER: UXB,
        kStatusCode: _r8,
        kWebSocket: jr8
    } = Og(), {
        concat: kc1,
        toArrayBuffer: Tr8,
        unmask: Pr8
    } = RNA(), {
        isValidStatusCode: Sr8,
        isValidUTF8: wXB
    } = VYA(), RtA = Buffer[Symbol.species];
    class qXB extends Mr8 {
        constructor(A = {}) {
            super();
            this._allowSynchronousEvents = A.allowSynchronousEvents !== void 0 ? A.allowSynchronousEvents : !0, this._binaryType = A.binaryType || Rr8[0], this._extensions = A.extensions || {}, this._isServer = !!A.isServer, this._maxPayload = A.maxPayload | 0, this._skipUTF8Validation = !!A.skipUTF8Validation, this[jr8] = void 0, this._bufferedBytes = 0, this._buffers = [], this._compressed = !1, this._payloadLength = 0, this._mask = void 0, this._fragmented = 0, this._masked = !1, this._fin = !1, this._opcode = 0, this._totalPayloadLength = 0, this._messageLength = 0, this._fragments = [], this._errored = !1, this._loop = !1, this._state = 0
        }
        _write(A, Q, B) {
            if (this._opcode === 8 && this._state == 0) return B();
            this._bufferedBytes += A.length, this._buffers.push(A), this.startLoop(B)
        }
        consume(A) {
            if (this._bufferedBytes -= A, A === this._buffers[0].length) return this._buffers.shift();
            if (A < this._buffers[0].length) {
                let B = this._buffers[0];
                return this._buffers[0] = new RtA(B.buffer, B.byteOffset + A, B.length - A), new RtA(B.buffer, B.byteOffset, A)
            }
            let Q = Buffer.allocUnsafe(A);
            do {
                let B = this._buffers[0],
                    G = Q.length - A;
                if (A >= B.length) Q.set(this._buffers.shift(), G);
                else Q.set(new Uint8Array(B.buffer, B.byteOffset, A), G), this._buffers[0] = new RtA(B.buffer, B.byteOffset + A, B.length - A);
                A -= B.length
            } while (A > 0);
            return Q
        }
        startLoop(A) {
            this._loop = !0;
            do switch (this._state) {
                case 0:
                    this.getInfo(A);
                    break;
                case 1:
                    this.getPayloadLength16(A);
                    break;
                case 2:
                    this.getPayloadLength64(A);
                    break;
                case 3:
                    this.getMask();
                    break;
                case 4:
                    this.getData(A);
                    break;
                case 5:
                case 6:
                    this._loop = !1;
                    return
            }
            while (this._loop);
            if (!this._errored) A()
        }
        getInfo(A) {
            if (this._bufferedBytes < 2) {
                this._loop = !1;
                return
            }
            let Q = this.consume(2);
            if ((Q[0] & 48) !== 0) {
                let G = this.createError(RangeError, "RSV2 and RSV3 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_2_3");
                A(G);
                return
            }
            let B = (Q[0] & 64) === 64;
            if (B && !this._extensions[$XB.extensionName]) {
                let G = this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1");
                A(G);
                return
            }
            if (this._fin = (Q[0] & 128) === 128, this._opcode = Q[0] & 15, this._payloadLength = Q[1] & 127, this._opcode === 0) {
                if (B) {
                    let G = this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1");
                    A(G);
                    return
                }
                if (!this._fragmented) {
                    let G = this.createError(RangeError, "invalid opcode 0", !0, 1002, "WS_ERR_INVALID_OPCODE");
                    A(G);
                    return
                }
                this._opcode = this._fragmented
            } else if (this._opcode === 1 || this._opcode === 2) {
                if (this._fragmented) {
                    let G = this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE");
                    A(G);
                    return
                }
                this._compressed = B
            } else if (this._opcode > 7 && this._opcode < 11) {
                if (!this._fin) {
                    let G = this.createError(RangeError, "FIN must be set", !0, 1002, "WS_ERR_EXPECTED_FIN");
                    A(G);
                    return
                }
                if (B) {
                    let G = this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1");
                    A(G);
                    return
                }
                if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
                    let G = this.createError(RangeError, `invalid payload length ${this._payloadLength}`, !0, 1002, "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH");
                    A(G);
                    return
                }
            } else {
                let G = this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE");
                A(G);
                return
            }
            if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
            if (this._masked = (Q[1] & 128) === 128, this._isServer) {
                if (!this._masked) {
                    let G = this.createError(RangeError, "MASK must be set", !0, 1002, "WS_ERR_EXPECTED_MASK");
                    A(G);
                    return
                }
            } else if (this._masked) {
                let G = this.createError(RangeError, "MASK must be clear", !0, 1002, "WS_ERR_UNEXPECTED_MASK");
                A(G);
                return
            }
            if (this._payloadLength === 126) this._state = 1;
            else if (this._payloadLength === 127) this._state = 2;
            else this.haveLength(A)
        }
        getPayloadLength16(A) {
            if (this._bufferedBytes < 2) {
                this._loop = !1;
                return
            }
            this._payloadLength = this.consume(2).readUInt16BE(0), this.haveLength(A)
        }
        getPayloadLength64(A) {
            if (this._bufferedBytes < 8) {
                this._loop = !1;
                return
            }
            let Q = this.consume(8),
                B = Q.readUInt32BE(0);
            if (B > Math.pow(2, 21) - 1) {
                let G = this.createError(RangeError, "Unsupported WebSocket frame: payload length > 2^53 - 1", !1, 1009, "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH");
                A(G);
                return
            }
            this._payloadLength = B * Math.pow(2, 32) + Q.readUInt32BE(4), this.haveLength(A)
        }
        haveLength(A) {
            if (this._payloadLength && this._opcode < 8) {
                if (this._totalPayloadLength += this._payloadLength, this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
                    let Q = this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
                    A(Q);
                    return
                }
            }
            if (this._masked) this._state = 3;
            else this._state = 4
        }
        getMask() {
            if (this._bufferedBytes < 4) {
                this._loop = !1;
                return
            }
            this._mask = this.consume(4), this._state = 4
        }
        getData(A) {
            let Q = UXB;
            if (this._payloadLength) {
                if (this._bufferedBytes < this._payloadLength) {
                    this._loop = !1;
                    return
                }
                if (Q = this.consume(this._payloadLength), this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) Pr8(Q, this._mask)
            }
            if (this._opcode > 7) {
                this.controlMessage(Q, A);
                return
            }
            if (this._compressed) {
                this._state = 5, this.decompress(Q, A);
                return
            }
            if (Q.length) this._messageLength = this._totalPayloadLength, this._fragments.push(Q);
            this.dataMessage(A)
        }
        decompress(A, Q) {
            this._extensions[$XB.extensionName].decompress(A, this._fin, (G, Z) => {
                if (G) return Q(G);
                if (Z.length) {
                    if (this._messageLength += Z.length, this._messageLength > this._maxPayload && this._maxPayload > 0) {
                        let Y = this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
                        Q(Y);
                        return
                    }
                    this._fragments.push(Z)
                }
                if (this.dataMessage(Q), this._state === 0) this.startLoop(Q)
            })
        }
        dataMessage(A) {
            if (!this._fin) {
                this._state = 0;
                return
            }
            let Q = this._messageLength,
                B = this._fragments;
            if (this._totalPayloadLength = 0, this._messageLength = 0, this._fragmented = 0, this._fragments = [], this._opcode === 2) {
                let G;
                if (this._binaryType === "nodebuffer") G = kc1(B, Q);
                else if (this._binaryType === "arraybuffer") G = Tr8(kc1(B, Q));
                else if (this._binaryType === "blob") G = new Blob(B);
                else G = B;
                if (this._allowSynchronousEvents) this.emit("message", G, !0), this._state = 0;
                else this._state = 6, setImmediate(() => {
                    this.emit("message", G, !0), this._state = 0, this.startLoop(A)
                })
            } else {
                let G = kc1(B, Q);
                if (!this._skipUTF8Validation && !wXB(G)) {
                    let Z = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
                    A(Z);
                    return
                }
                if (this._state === 5 || this._allowSynchronousEvents) this.emit("message", G, !1), this._state = 0;
                else this._state = 6, setImmediate(() => {
                    this.emit("message", G, !1), this._state = 0, this.startLoop(A)
                })
            }
        }
        controlMessage(A, Q) {
            if (this._opcode === 8) {
                if (A.length === 0) this._loop = !1, this.emit("conclude", 1005, UXB), this.end();
                else {
                    let B = A.readUInt16BE(0);
                    if (!Sr8(B)) {
                        let Z = this.createError(RangeError, `invalid status code ${B}`, !0, 1002, "WS_ERR_INVALID_CLOSE_CODE");
                        Q(Z);
                        return
                    }
                    let G = new RtA(A.buffer, A.byteOffset + 2, A.length - 2);
                    if (!this._skipUTF8Validation && !wXB(G)) {
                        let Z = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
                        Q(Z);
                        return
                    }
                    this._loop = !1, this.emit("conclude", B, G), this.end()
                }
                this._state = 0;
                return
            }
            if (this._allowSynchronousEvents) this.emit(this._opcode === 9 ? "ping" : "pong", A), this._state = 0;
            else this._state = 6, setImmediate(() => {
                this.emit(this._opcode === 9 ? "ping" : "pong", A), this._state = 0, this.startLoop(Q)
            })
        }
        createError(A, Q, B, G, Z) {
            this._loop = !1, this._errored = !0;
            let Y = new A(B ? `Invalid WebSocket frame: ${Q}` : Q);
            return Error.captureStackTrace(Y, this.createError), Y.code = Z, Y[_r8] = G, Y
        }
    }
    NXB.exports = qXB
});
