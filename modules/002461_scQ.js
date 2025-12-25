var scQ = U((M1G, rcQ) => {
    var {
        Writable: ZH8
    } = LA("node:stream"), YH8 = LA("node:assert"), {
        parserStates: gU,
        opcodes: WZA,
        states: JH8,
        emptyBuffer: ucQ,
        sentCloseFrameState: mcQ
    } = Y1A(), {
        kReadyState: XH8,
        kSentClose: dcQ,
        kResponse: pcQ,
        kReceivedClose: ccQ
    } = QqA(), {
        channels: QrA
    } = NGA(), {
        isValidStatusCode: IH8,
        isValidOpcode: WH8,
        failWebsocketConnection: FM,
        websocketMessageReceived: lcQ,
        utf8Decode: KH8,
        isControlFrame: icQ,
        isTextBinaryFrame: Kg1,
        isContinuationFrame: VH8
    } = ZqA(), {
        WebsocketFrameSend: ncQ
    } = roA(), {
        closeWebSocketConnection: acQ
    } = Wg1(), {
        PerMessageDeflate: HH8
    } = gcQ();
    class ocQ extends ZH8 {
        #A = [];
        #Q = 0;
        #B = !1;
        #Z = gU.INFO;
        #G = {};
        #X = [];
        #Y;
        constructor(A, Q) {
            super();
            if (this.ws = A, this.#Y = Q == null ? new Map : Q, this.#Y.has("permessage-deflate")) this.#Y.set("permessage-deflate", new HH8(Q))
        }
        _write(A, Q, B) {
            this.#A.push(A), this.#Q += A.length, this.#B = !0, this.run(B)
        }
        run(A) {
            while (this.#B)
                if (this.#Z === gU.INFO) {
                    if (this.#Q < 2) return A();
                    let Q = this.consume(2),
                        B = (Q[0] & 128) !== 0,
                        G = Q[0] & 15,
                        Z = (Q[1] & 128) === 128,
                        Y = !B && G !== WZA.CONTINUATION,
                        J = Q[1] & 127,
                        X = Q[0] & 64,
                        I = Q[0] & 32,
                        W = Q[0] & 16;
                    if (!WH8(G)) return FM(this.ws, "Invalid opcode received"), A();
                    if (Z) return FM(this.ws, "Frame cannot be masked"), A();
                    if (X !== 0 && !this.#Y.has("permessage-deflate")) {
                        FM(this.ws, "Expected RSV1 to be clear.");
                        return
                    }
                    if (I !== 0 || W !== 0) {
                        FM(this.ws, "RSV1, RSV2, RSV3 must be clear");
                        return
                    }
                    if (Y && !Kg1(G)) {
                        FM(this.ws, "Invalid frame type was fragmented.");
                        return
                    }
                    if (Kg1(G) && this.#X.length > 0) {
                        FM(this.ws, "Expected continuation frame");
                        return
                    }
                    if (this.#G.fragmented && Y) {
                        FM(this.ws, "Fragmented frame exceeded 125 bytes.");
                        return
                    }
                    if ((J > 125 || Y) && icQ(G)) {
                        FM(this.ws, "Control frame either too large or fragmented");
                        return
                    }
                    if (VH8(G) && this.#X.length === 0 && !this.#G.compressed) {
                        FM(this.ws, "Unexpected continuation frame");
                        return
                    }
                    if (J <= 125) this.#G.payloadLength = J, this.#Z = gU.READ_DATA;
                    else if (J === 126) this.#Z = gU.PAYLOADLENGTH_16;
                    else if (J === 127) this.#Z = gU.PAYLOADLENGTH_64;
                    if (Kg1(G)) this.#G.binaryType = G, this.#G.compressed = X !== 0;
                    this.#G.opcode = G, this.#G.masked = Z, this.#G.fin = B, this.#G.fragmented = Y
                } else if (this.#Z === gU.PAYLOADLENGTH_16) {
                if (this.#Q < 2) return A();
                let Q = this.consume(2);
                this.#G.payloadLength = Q.readUInt16BE(0), this.#Z = gU.READ_DATA
            } else if (this.#Z === gU.PAYLOADLENGTH_64) {
                if (this.#Q < 8) return A();
                let Q = this.consume(8),
                    B = Q.readUInt32BE(0);
                if (B > 2147483647) {
                    FM(this.ws, "Received payload length > 2^31 bytes.");
                    return
                }
                let G = Q.readUInt32BE(4);
                this.#G.payloadLength = (B << 8) + G, this.#Z = gU.READ_DATA
            } else if (this.#Z === gU.READ_DATA) {
                if (this.#Q < this.#G.payloadLength) return A();
                let Q = this.consume(this.#G.payloadLength);
                if (icQ(this.#G.opcode)) this.#B = this.parseControlFrame(Q), this.#Z = gU.INFO;
                else if (!this.#G.compressed) {
                    if (this.#X.push(Q), !this.#G.fragmented && this.#G.fin) {
                        let B = Buffer.concat(this.#X);
                        lcQ(this.ws, this.#G.binaryType, B), this.#X.length = 0
                    }
                    this.#Z = gU.INFO
                } else {
                    this.#Y.get("permessage-deflate").decompress(Q, this.#G.fin, (B, G) => {
                        if (B) {
                            acQ(this.ws, 1007, B.message, B.message.length);
                            return
                        }
                        if (this.#X.push(G), !this.#G.fin) {
                            this.#Z = gU.INFO, this.#B = !0, this.run(A);
                            return
                        }
                        lcQ(this.ws, this.#G.binaryType, Buffer.concat(this.#X)), this.#B = !0, this.#Z = gU.INFO, this.#X.length = 0, this.run(A)
                    }), this.#B = !1;
                    break
                }
            }
        }
        consume(A) {
            if (A > this.#Q) throw Error("Called consume() before buffers satiated.");
            else if (A === 0) return ucQ;
            if (this.#A[0].length === A) return this.#Q -= this.#A[0].length, this.#A.shift();
            let Q = Buffer.allocUnsafe(A),
                B = 0;
            while (B !== A) {
                let G = this.#A[0],
                    {
                        length: Z
                    } = G;
                if (Z + B === A) {
                    Q.set(this.#A.shift(), B);
                    break
                } else if (Z + B > A) {
                    Q.set(G.subarray(0, A - B), B), this.#A[0] = G.subarray(A - B);
                    break
                } else Q.set(this.#A.shift(), B), B += G.length
            }
            return this.#Q -= A, Q
        }
        parseCloseBody(A) {
            YH8(A.length !== 1);
            let Q;
            if (A.length >= 2) Q = A.readUInt16BE(0);
            if (Q !== void 0 && !IH8(Q)) return {
                code: 1002,
                reason: "Invalid status code",
                error: !0
            };
            let B = A.subarray(2);
            if (B[0] === 239 && B[1] === 187 && B[2] === 191) B = B.subarray(3);
            try {
                B = KH8(B)
            } catch {
                return {
                    code: 1007,
                    reason: "Invalid UTF-8",
                    error: !0
                }
            }
            return {
                code: Q,
                reason: B,
                error: !1
            }
        }
        parseControlFrame(A) {
            let {
                opcode: Q,
                payloadLength: B
            } = this.#G;
            if (Q === WZA.CLOSE) {
                if (B === 1) return FM(this.ws, "Received close frame with a 1-byte body."), !1;
                if (this.#G.closeInfo = this.parseCloseBody(A), this.#G.closeInfo.error) {
                    let {
                        code: G,
                        reason: Z
                    } = this.#G.closeInfo;
                    return acQ(this.ws, G, Z, Z.length), FM(this.ws, Z), !1
                }
                if (this.ws[dcQ] !== mcQ.SENT) {
                    let G = ucQ;
                    if (this.#G.closeInfo.code) G = Buffer.allocUnsafe(2), G.writeUInt16BE(this.#G.closeInfo.code, 0);
                    let Z = new ncQ(G);
                    this.ws[pcQ].socket.write(Z.createFrame(WZA.CLOSE), (Y) => {
                        if (!Y) this.ws[dcQ] = mcQ.SENT
                    })
                }
                return this.ws[XH8] = JH8.CLOSING, this.ws[ccQ] = !0, !1
            } else if (Q === WZA.PING) {
                if (!this.ws[ccQ]) {
                    let G = new ncQ(A);
                    if (this.ws[pcQ].socket.write(G.createFrame(WZA.PONG)), QrA.ping.hasSubscribers) QrA.ping.publish({
                        payload: A
                    })
                }
            } else if (Q === WZA.PONG) {
                if (QrA.pong.hasSubscribers) QrA.pong.publish({
                    payload: A
                })
            }
            return !0
        }
        get closingInfo() {
            return this.#G.closeInfo
        }
    }
    rcQ.exports = {
        ByteParser: ocQ
    }
});
