var iUA = U((dn6) => {
    var UxQ = Kk1(),
        yAA = zxQ();
    class HGA {
        bytes;
        constructor(A) {
            if (this.bytes = A, A.byteLength !== 8) throw Error("Int64 buffers must be exactly 8 bytes")
        }
        static fromNumber(A) {
            if (A > 9223372036854776000 || A < -9223372036854776000) throw Error(`${A} is too large (or, if negative, too small) to represent as an Int64`);
            let Q = new Uint8Array(8);
            for (let B = 7, G = Math.abs(Math.round(A)); B > -1 && G > 0; B--, G /= 256) Q[B] = G;
            if (A < 0) CxQ(Q);
            return new HGA(Q)
        }
        valueOf() {
            let A = this.bytes.slice(0),
                Q = A[0] & 128;
            if (Q) CxQ(A);
            return parseInt(yAA.toHex(A), 16) * (Q ? -1 : 1)
        }
        toString() {
            return String(this.valueOf())
        }
    }

    function CxQ(A) {
        for (let Q = 0; Q < 8; Q++) A[Q] ^= 255;
        for (let Q = 7; Q > -1; Q--)
            if (A[Q]++, A[Q] !== 0) break
    }
    class Dk1 {
        toUtf8;
        fromUtf8;
        constructor(A, Q) {
            this.toUtf8 = A, this.fromUtf8 = Q
        }
        format(A) {
            let Q = [];
            for (let Z of Object.keys(A)) {
                let Y = this.fromUtf8(Z);
                Q.push(Uint8Array.from([Y.byteLength]), Y, this.formatHeaderValue(A[Z]))
            }
            let B = new Uint8Array(Q.reduce((Z, Y) => Z + Y.byteLength, 0)),
                G = 0;
            for (let Z of Q) B.set(Z, G), G += Z.byteLength;
            return B
        }
        formatHeaderValue(A) {
            switch (A.type) {
                case "boolean":
                    return Uint8Array.from([A.value ? 0 : 1]);
                case "byte":
                    return Uint8Array.from([2, A.value]);
                case "short":
                    let Q = new DataView(new ArrayBuffer(3));
                    return Q.setUint8(0, 3), Q.setInt16(1, A.value, !1), new Uint8Array(Q.buffer);
                case "integer":
                    let B = new DataView(new ArrayBuffer(5));
                    return B.setUint8(0, 4), B.setInt32(1, A.value, !1), new Uint8Array(B.buffer);
                case "long":
                    let G = new Uint8Array(9);
                    return G[0] = 5, G.set(A.value.bytes, 1), G;
                case "binary":
                    let Z = new DataView(new ArrayBuffer(3 + A.value.byteLength));
                    Z.setUint8(0, 6), Z.setUint16(1, A.value.byteLength, !1);
                    let Y = new Uint8Array(Z.buffer);
                    return Y.set(A.value, 3), Y;
                case "string":
                    let J = this.fromUtf8(A.value),
                        X = new DataView(new ArrayBuffer(3 + J.byteLength));
                    X.setUint8(0, 7), X.setUint16(1, J.byteLength, !1);
                    let I = new Uint8Array(X.buffer);
                    return I.set(J, 3), I;
                case "timestamp":
                    let W = new Uint8Array(9);
                    return W[0] = 8, W.set(HGA.fromNumber(A.value.valueOf()).bytes, 1), W;
                case "uuid":
                    if (!gn6.test(A.value)) throw Error(`Invalid UUID received: ${A.value}`);
                    let K = new Uint8Array(17);
                    return K[0] = 9, K.set(yAA.fromHex(A.value.replace(/\-/g, "")), 1), K
            }
        }
        parse(A) {
            let Q = {},
                B = 0;
            while (B < A.byteLength) {
                let G = A.getUint8(B++),
                    Z = this.toUtf8(new Uint8Array(A.buffer, A.byteOffset + B, G));
                switch (B += G, A.getUint8(B++)) {
                    case 0:
                        Q[Z] = {
                            type: $xQ,
                            value: !0
                        };
                        break;
                    case 1:
                        Q[Z] = {
                            type: $xQ,
                            value: !1
                        };
                        break;
                    case 2:
                        Q[Z] = {
                            type: Sn6,
                            value: A.getInt8(B++)
                        };
                        break;
                    case 3:
                        Q[Z] = {
                            type: xn6,
                            value: A.getInt16(B, !1)
                        }, B += 2;
                        break;
                    case 4:
                        Q[Z] = {
                            type: yn6,
                            value: A.getInt32(B, !1)
                        }, B += 4;
                        break;
                    case 5:
                        Q[Z] = {
                            type: vn6,
                            value: new HGA(new Uint8Array(A.buffer, A.byteOffset + B, 8))
                        }, B += 8;
                        break;
                    case 6:
                        let Y = A.getUint16(B, !1);
                        B += 2, Q[Z] = {
                            type: kn6,
                            value: new Uint8Array(A.buffer, A.byteOffset + B, Y)
                        }, B += Y;
                        break;
                    case 7:
                        let J = A.getUint16(B, !1);
                        B += 2, Q[Z] = {
                            type: bn6,
                            value: this.toUtf8(new Uint8Array(A.buffer, A.byteOffset + B, J))
                        }, B += J;
                        break;
                    case 8:
                        Q[Z] = {
                            type: fn6,
                            value: new Date(new HGA(new Uint8Array(A.buffer, A.byteOffset + B, 8)).valueOf())
                        }, B += 8;
                        break;
                    case 9:
                        let X = new Uint8Array(A.buffer, A.byteOffset + B, 16);
                        B += 16, Q[Z] = {
                            type: hn6,
                            value: `${yAA.toHex(X.subarray(0,4))}-${yAA.toHex(X.subarray(4,6))}-${yAA.toHex(X.subarray(6,8))}-${yAA.toHex(X.subarray(8,10))}-${yAA.toHex(X.subarray(10))}`
                        };
                        break;
                    default:
                        throw Error("Unrecognized header type tag")
                }
            }
            return Q
        }
    }
    var $xQ = "boolean",
        Sn6 = "byte",
        xn6 = "short",
        yn6 = "integer",
        vn6 = "long",
        kn6 = "binary",
        bn6 = "string",
        fn6 = "timestamp",
        hn6 = "uuid",
        gn6 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        wxQ = 4,
        xl = wxQ * 2,
        vAA = 4,
        un6 = xl + vAA * 2;

    function mn6({
        byteLength: A,
        byteOffset: Q,
        buffer: B
    }) {
        if (A < un6) throw Error("Provided message too short to accommodate event stream message overhead");
        let G = new DataView(B, Q, A),
            Z = G.getUint32(0, !1);
        if (A !== Z) throw Error("Reported message length does not match received message length");
        let Y = G.getUint32(wxQ, !1),
            J = G.getUint32(xl, !1),
            X = G.getUint32(A - vAA, !1),
            I = new UxQ.Crc32().update(new Uint8Array(B, Q, xl));
        if (J !== I.digest()) throw Error(`The prelude checksum specified in the message (${J}) does not match the calculated CRC32 checksum (${I.digest()})`);
        if (I.update(new Uint8Array(B, Q + xl, A - (xl + vAA))), X !== I.digest()) throw Error(`The message checksum (${I.digest()}) did not match the expected value of ${X}`);
        return {
            headers: new DataView(B, Q + xl + vAA, Y),
            body: new Uint8Array(B, Q + xl + vAA + Y, Z - Y - (xl + vAA + vAA))
        }
    }
    class qxQ {
        headerMarshaller;
        messageBuffer;
        isEndOfStream;
        constructor(A, Q) {
            this.headerMarshaller = new Dk1(A, Q), this.messageBuffer = [], this.isEndOfStream = !1
        }
        feed(A) {
            this.messageBuffer.push(this.decode(A))
        }
        endOfStream() {
            this.isEndOfStream = !0
        }
        getMessage() {
            let A = this.messageBuffer.pop(),
                Q = this.isEndOfStream;
            return {
                getMessage() {
                    return A
                },
                isEndOfStream() {
                    return Q
                }
            }
        }
        getAvailableMessages() {
            let A = this.messageBuffer;
            this.messageBuffer = [];
            let Q = this.isEndOfStream;
            return {
                getMessages() {
                    return A
                },
                isEndOfStream() {
                    return Q
                }
            }
        }
        encode({
            headers: A,
            body: Q
        }) {
            let B = this.headerMarshaller.format(A),
                G = B.byteLength + Q.byteLength + 16,
                Z = new Uint8Array(G),
                Y = new DataView(Z.buffer, Z.byteOffset, Z.byteLength),
                J = new UxQ.Crc32;
            return Y.setUint32(0, G, !1), Y.setUint32(4, B.byteLength, !1), Y.setUint32(8, J.update(Z.subarray(0, 8)).digest(), !1), Z.set(B, 12), Z.set(Q, B.byteLength + 12), Y.setUint32(G - 4, J.update(Z.subarray(8, G - 4)).digest(), !1), Z
        }
        decode(A) {
            let {
                headers: Q,
                body: B
            } = mn6(A);
            return {
                headers: this.headerMarshaller.parse(Q),
                body: B
            }
        }
        formatHeaders(A) {
            return this.headerMarshaller.format(A)
        }
    }
    class NxQ {
        options;
        constructor(A) {
            this.options = A
        } [Symbol.asyncIterator]() {
            return this.asyncIterator()
        }
        async * asyncIterator() {
            for await (let A of this.options.inputStream) yield this.options.decoder.decode(A)
        }
    }
    class LxQ {
        options;
        constructor(A) {
            this.options = A
        } [Symbol.asyncIterator]() {
            return this.asyncIterator()
        }
        async * asyncIterator() {
            for await (let A of this.options.messageStream) yield this.options.encoder.encode(A);
            if (this.options.includeEndFrame) yield new Uint8Array(0)
        }
    }
    class OxQ {
        options;
        constructor(A) {
            this.options = A
        } [Symbol.asyncIterator]() {
            return this.asyncIterator()
        }
        async * asyncIterator() {
            for await (let A of this.options.messageStream) {
                let Q = await this.options.deserializer(A);
                if (Q === void 0) continue;
                yield Q
            }
        }
    }
    class MxQ {
        options;
        constructor(A) {
            this.options = A
        } [Symbol.asyncIterator]() {
            return this.asyncIterator()
        }
        async * asyncIterator() {
            for await (let A of this.options.inputStream) yield this.options.serializer(A)
        }
    }
    dn6.EventStreamCodec = qxQ;
    dn6.HeaderMarshaller = Dk1;
    dn6.Int64 = HGA;
    dn6.MessageDecoderStream = NxQ;
    dn6.MessageEncoderStream = LxQ;
    dn6.SmithyMessageDecoderStream = OxQ;
    dn6.SmithyMessageEncoderStream = MxQ
});
