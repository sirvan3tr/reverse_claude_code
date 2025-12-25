var FNB = U((LwG, DNB) => {
    var {
        defineProperty: F01,
        getOwnPropertyDescriptor: lG3,
        getOwnPropertyNames: iG3
    } = Object, nG3 = Object.prototype.hasOwnProperty, rg = (A, Q) => F01(A, "name", {
        value: Q,
        configurable: !0
    }), aG3 = (A, Q) => {
        for (var B in Q) F01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, oG3 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of iG3(Q))
                if (!nG3.call(A, Z) && Z !== B) F01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = lG3(Q, Z)) || G.enumerable
                })
        }
        return A
    }, rG3 = (A) => oG3(F01({}, "__esModule", {
        value: !0
    }), A), BNB = {};
    aG3(BNB, {
        EventStreamCodec: () => WZ3,
        HeaderMarshaller: () => YNB,
        Int64: () => D01,
        MessageDecoderStream: () => KZ3,
        MessageEncoderStream: () => VZ3,
        SmithyMessageDecoderStream: () => HZ3,
        SmithyMessageEncoderStream: () => DZ3
    });
    DNB.exports = rG3(BNB);
    var sG3 = V01(),
        h0A = ANB(),
        GNB = class A {
            constructor(Q) {
                if (this.bytes = Q, Q.byteLength !== 8) throw Error("Int64 buffers must be exactly 8 bytes")
            }
            static fromNumber(Q) {
                if (Q > 9223372036854776000 || Q < -9223372036854776000) throw Error(`${Q} is too large (or, if negative, too small) to represent as an Int64`);
                let B = new Uint8Array(8);
                for (let G = 7, Z = Math.abs(Math.round(Q)); G > -1 && Z > 0; G--, Z /= 256) B[G] = Z;
                if (Q < 0) Ho1(B);
                return new A(B)
            }
            valueOf() {
                let Q = this.bytes.slice(0),
                    B = Q[0] & 128;
                if (B) Ho1(Q);
                return parseInt((0, h0A.toHex)(Q), 16) * (B ? -1 : 1)
            }
            toString() {
                return String(this.valueOf())
            }
        };
    rg(GNB, "Int64");
    var D01 = GNB;

    function Ho1(A) {
        for (let Q = 0; Q < 8; Q++) A[Q] ^= 255;
        for (let Q = 7; Q > -1; Q--)
            if (A[Q]++, A[Q] !== 0) break
    }
    rg(Ho1, "negate");
    var ZNB = class {
        constructor(Q, B) {
            this.toUtf8 = Q, this.fromUtf8 = B
        }
        format(Q) {
            let B = [];
            for (let Y of Object.keys(Q)) {
                let J = this.fromUtf8(Y);
                B.push(Uint8Array.from([J.byteLength]), J, this.formatHeaderValue(Q[Y]))
            }
            let G = new Uint8Array(B.reduce((Y, J) => Y + J.byteLength, 0)),
                Z = 0;
            for (let Y of B) G.set(Y, Z), Z += Y.byteLength;
            return G
        }
        formatHeaderValue(Q) {
            switch (Q.type) {
                case "boolean":
                    return Uint8Array.from([Q.value ? 0 : 1]);
                case "byte":
                    return Uint8Array.from([2, Q.value]);
                case "short":
                    let B = new DataView(new ArrayBuffer(3));
                    return B.setUint8(0, 3), B.setInt16(1, Q.value, !1), new Uint8Array(B.buffer);
                case "integer":
                    let G = new DataView(new ArrayBuffer(5));
                    return G.setUint8(0, 4), G.setInt32(1, Q.value, !1), new Uint8Array(G.buffer);
                case "long":
                    let Z = new Uint8Array(9);
                    return Z[0] = 5, Z.set(Q.value.bytes, 1), Z;
                case "binary":
                    let Y = new DataView(new ArrayBuffer(3 + Q.value.byteLength));
                    Y.setUint8(0, 6), Y.setUint16(1, Q.value.byteLength, !1);
                    let J = new Uint8Array(Y.buffer);
                    return J.set(Q.value, 3), J;
                case "string":
                    let X = this.fromUtf8(Q.value),
                        I = new DataView(new ArrayBuffer(3 + X.byteLength));
                    I.setUint8(0, 7), I.setUint16(1, X.byteLength, !1);
                    let W = new Uint8Array(I.buffer);
                    return W.set(X, 3), W;
                case "timestamp":
                    let K = new Uint8Array(9);
                    return K[0] = 8, K.set(D01.fromNumber(Q.value.valueOf()).bytes, 1), K;
                case "uuid":
                    if (!JZ3.test(Q.value)) throw Error(`Invalid UUID received: ${Q.value}`);
                    let V = new Uint8Array(17);
                    return V[0] = 9, V.set((0, h0A.fromHex)(Q.value.replace(/\-/g, "")), 1), V
            }
        }
        parse(Q) {
            let B = {},
                G = 0;
            while (G < Q.byteLength) {
                let Z = Q.getUint8(G++),
                    Y = this.toUtf8(new Uint8Array(Q.buffer, Q.byteOffset + G, Z));
                switch (G += Z, Q.getUint8(G++)) {
                    case 0:
                        B[Y] = {
                            type: QNB,
                            value: !0
                        };
                        break;
                    case 1:
                        B[Y] = {
                            type: QNB,
                            value: !1
                        };
                        break;
                    case 2:
                        B[Y] = {
                            type: tG3,
                            value: Q.getInt8(G++)
                        };
                        break;
                    case 3:
                        B[Y] = {
                            type: eG3,
                            value: Q.getInt16(G, !1)
                        }, G += 2;
                        break;
                    case 4:
                        B[Y] = {
                            type: AZ3,
                            value: Q.getInt32(G, !1)
                        }, G += 4;
                        break;
                    case 5:
                        B[Y] = {
                            type: QZ3,
                            value: new D01(new Uint8Array(Q.buffer, Q.byteOffset + G, 8))
                        }, G += 8;
                        break;
                    case 6:
                        let J = Q.getUint16(G, !1);
                        G += 2, B[Y] = {
                            type: BZ3,
                            value: new Uint8Array(Q.buffer, Q.byteOffset + G, J)
                        }, G += J;
                        break;
                    case 7:
                        let X = Q.getUint16(G, !1);
                        G += 2, B[Y] = {
                            type: GZ3,
                            value: this.toUtf8(new Uint8Array(Q.buffer, Q.byteOffset + G, X))
                        }, G += X;
                        break;
                    case 8:
                        B[Y] = {
                            type: ZZ3,
                            value: new Date(new D01(new Uint8Array(Q.buffer, Q.byteOffset + G, 8)).valueOf())
                        }, G += 8;
                        break;
                    case 9:
                        let I = new Uint8Array(Q.buffer, Q.byteOffset + G, 16);
                        G += 16, B[Y] = {
                            type: YZ3,
                            value: `${(0,h0A.toHex)(I.subarray(0,4))}-${(0,h0A.toHex)(I.subarray(4,6))}-${(0,h0A.toHex)(I.subarray(6,8))}-${(0,h0A.toHex)(I.subarray(8,10))}-${(0,h0A.toHex)(I.subarray(10))}`
                        };
                        break;
                    default:
                        throw Error("Unrecognized header type tag")
                }
            }
            return B
        }
    };
    rg(ZNB, "HeaderMarshaller");
    var YNB = ZNB,
        QNB = "boolean",
        tG3 = "byte",
        eG3 = "short",
        AZ3 = "integer",
        QZ3 = "long",
        BZ3 = "binary",
        GZ3 = "string",
        ZZ3 = "timestamp",
        YZ3 = "uuid",
        JZ3 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        XZ3 = V01(),
        JNB = 4,
        Hn = JNB * 2,
        g0A = 4,
        IZ3 = Hn + g0A * 2;

    function XNB({
        byteLength: A,
        byteOffset: Q,
        buffer: B
    }) {
        if (A < IZ3) throw Error("Provided message too short to accommodate event stream message overhead");
        let G = new DataView(B, Q, A),
            Z = G.getUint32(0, !1);
        if (A !== Z) throw Error("Reported message length does not match received message length");
        let Y = G.getUint32(JNB, !1),
            J = G.getUint32(Hn, !1),
            X = G.getUint32(A - g0A, !1),
            I = new XZ3.Crc32().update(new Uint8Array(B, Q, Hn));
        if (J !== I.digest()) throw Error(`The prelude checksum specified in the message (${J}) does not match the calculated CRC32 checksum (${I.digest()})`);
        if (I.update(new Uint8Array(B, Q + Hn, A - (Hn + g0A))), X !== I.digest()) throw Error(`The message checksum (${I.digest()}) did not match the expected value of ${X}`);
        return {
            headers: new DataView(B, Q + Hn + g0A, Y),
            body: new Uint8Array(B, Q + Hn + g0A + Y, Z - Y - (Hn + g0A + g0A))
        }
    }
    rg(XNB, "splitMessage");
    var INB = class {
        constructor(Q, B) {
            this.headerMarshaller = new YNB(Q, B), this.messageBuffer = [], this.isEndOfStream = !1
        }
        feed(Q) {
            this.messageBuffer.push(this.decode(Q))
        }
        endOfStream() {
            this.isEndOfStream = !0
        }
        getMessage() {
            let Q = this.messageBuffer.pop(),
                B = this.isEndOfStream;
            return {
                getMessage() {
                    return Q
                },
                isEndOfStream() {
                    return B
                }
            }
        }
        getAvailableMessages() {
            let Q = this.messageBuffer;
            this.messageBuffer = [];
            let B = this.isEndOfStream;
            return {
                getMessages() {
                    return Q
                },
                isEndOfStream() {
                    return B
                }
            }
        }
        encode({
            headers: Q,
            body: B
        }) {
            let G = this.headerMarshaller.format(Q),
                Z = G.byteLength + B.byteLength + 16,
                Y = new Uint8Array(Z),
                J = new DataView(Y.buffer, Y.byteOffset, Y.byteLength),
                X = new sG3.Crc32;
            return J.setUint32(0, Z, !1), J.setUint32(4, G.byteLength, !1), J.setUint32(8, X.update(Y.subarray(0, 8)).digest(), !1), Y.set(G, 12), Y.set(B, G.byteLength + 12), J.setUint32(Z - 4, X.update(Y.subarray(8, Z - 4)).digest(), !1), Y
        }
        decode(Q) {
            let {
                headers: B,
                body: G
            } = XNB(Q);
            return {
                headers: this.headerMarshaller.parse(B),
                body: G
            }
        }
        formatHeaders(Q) {
            return this.headerMarshaller.format(Q)
        }
    };
    rg(INB, "EventStreamCodec");
    var WZ3 = INB,
        WNB = class {
            constructor(Q) {
                this.options = Q
            } [Symbol.asyncIterator]() {
                return this.asyncIterator()
            }
            async * asyncIterator() {
                for await (let Q of this.options.inputStream) yield this.options.decoder.decode(Q)
            }
        };
    rg(WNB, "MessageDecoderStream");
    var KZ3 = WNB,
        KNB = class {
            constructor(Q) {
                this.options = Q
            } [Symbol.asyncIterator]() {
                return this.asyncIterator()
            }
            async * asyncIterator() {
                for await (let Q of this.options.messageStream) yield this.options.encoder.encode(Q);
                if (this.options.includeEndFrame) yield new Uint8Array(0)
            }
        };
    rg(KNB, "MessageEncoderStream");
    var VZ3 = KNB,
        VNB = class {
            constructor(Q) {
                this.options = Q
            } [Symbol.asyncIterator]() {
                return this.asyncIterator()
            }
            async * asyncIterator() {
                for await (let Q of this.options.messageStream) {
                    let B = await this.options.deserializer(Q);
                    if (B === void 0) continue;
                    yield B
                }
            }
        };
    rg(VNB, "SmithyMessageDecoderStream");
    var HZ3 = VNB,
        HNB = class {
            constructor(Q) {
                this.options = Q
            } [Symbol.asyncIterator]() {
                return this.asyncIterator()
            }
            async * asyncIterator() {
                for await (let Q of this.options.inputStream) yield this.options.serializer(Q)
            }
        };
    rg(HNB, "SmithyMessageEncoderStream");
    var DZ3 = HNB
});
