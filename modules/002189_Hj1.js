var Hj1 = U((Co4) => {
    var klA = NU(),
        MzQ = kG(),
        c$A = LU(),
        oa4 = L$A(),
        ra4 = qzQ(),
        O7A = vJ(),
        sa4 = TE(),
        RzQ = J_1(),
        ylA = 0,
        vlA = 1,
        JAA = 2,
        Xl = 3,
        p$A = 4,
        SlA = 5,
        _zQ = 6,
        e_1 = 7,
        jzQ = 20,
        Bj1 = 21,
        TzQ = 22,
        ta4 = 23,
        Zj1 = 24,
        XAA = 25,
        IAA = 26,
        Il = 27,
        Yj1 = 31;

    function M7A(A) {
        return typeof Buffer < "u" ? Buffer.alloc(A) : new Uint8Array(A)
    }
    var Jj1 = Symbol("@smithy/core/cbor::tagSymbol");

    function Xj1(A) {
        return A[Jj1] = !0, A
    }
    var ea4 = typeof TextDecoder < "u",
        Ao4 = typeof Buffer < "u",
        IZ = M7A(0),
        Th = new DataView(IZ.buffer, IZ.byteOffset, IZ.byteLength),
        NzQ = ea4 ? new TextDecoder : null,
        q3 = 0;

    function Qo4(A) {
        IZ = A, Th = new DataView(IZ.buffer, IZ.byteOffset, IZ.byteLength)
    }

    function Ph(A, Q) {
        if (A >= Q) throw Error("unexpected end of (decode) payload.");
        let B = (IZ[A] & 224) >> 5,
            G = IZ[A] & 31;
        switch (B) {
            case ylA:
            case vlA:
            case _zQ:
                let Z, Y;
                if (G < 24) Z = G, Y = 1;
                else switch (G) {
                    case Zj1:
                    case XAA:
                    case IAA:
                    case Il:
                        let J = SzQ[G],
                            X = J + 1;
                        if (Y = X, Q - A < X) throw Error(`countLength ${J} greater than remaining buf len.`);
                        let I = A + 1;
                        if (J === 1) Z = IZ[I];
                        else if (J === 2) Z = Th.getUint16(I);
                        else if (J === 4) Z = Th.getUint32(I);
                        else Z = Th.getBigUint64(I);
                        break;
                    default:
                        throw Error(`unexpected minor value ${G}.`)
                }
                if (B === ylA) return q3 = Y, Aj1(Z);
                else if (B === vlA) {
                    let J;
                    if (typeof Z === "bigint") J = BigInt(-1) - Z;
                    else J = -1 - Z;
                    return q3 = Y, Aj1(J)
                } else if (G === 2 || G === 3) {
                    let J = l$A(A + Y, Q),
                        X = BigInt(0),
                        I = A + Y + q3;
                    for (let W = I; W < I + J; ++W) X = X << BigInt(8) | BigInt(IZ[W]);
                    return q3 = Y + q3 + J, G === 3 ? -X - BigInt(1) : X
                } else if (G === 4) {
                    let J = Ph(A + Y, Q),
                        [X, I] = J,
                        W = I < 0 ? -1 : 1,
                        K = "0".repeat(Math.abs(X) + 1) + String(BigInt(W) * BigInt(I)),
                        V, H = I < 0 ? "-" : "";
                    if (V = X === 0 ? K : K.slice(0, K.length + X) + "." + K.slice(X), V = V.replace(/^0+/g, ""), V === "") V = "0";
                    if (V[0] === ".") V = "0" + V;
                    return V = H + V, q3 = Y + q3, klA.nv(V)
                } else {
                    let J = Ph(A + Y, Q);
                    return q3 = Y + q3, Xj1({
                        tag: Aj1(Z),
                        value: J
                    })
                }
            case Xl:
            case SlA:
            case p$A:
            case JAA:
                if (G === Yj1) switch (B) {
                    case Xl:
                        return Yo4(A, Q);
                    case SlA:
                        return Ko4(A, Q);
                    case p$A:
                        return Io4(A, Q);
                    case JAA:
                        return Jo4(A, Q)
                } else switch (B) {
                    case Xl:
                        return Zo4(A, Q);
                    case SlA:
                        return Wo4(A, Q);
                    case p$A:
                        return Xo4(A, Q);
                    case JAA:
                        return Ij1(A, Q)
                }
                default: return Vo4(A, Q)
        }
    }

    function PzQ(A, Q, B) {
        if (Ao4 && A.constructor?.name === "Buffer") return A.toString("utf-8", Q, B);
        if (NzQ) return NzQ.decode(A.subarray(Q, B));
        return MzQ.toUtf8(A.subarray(Q, B))
    }

    function Bo4(A) {
        let Q = Number(A);
        if (Q < Number.MIN_SAFE_INTEGER || Number.MAX_SAFE_INTEGER < Q) console.warn(Error(`@smithy/core/cbor - truncating BigInt(${A}) to ${Q} with loss of precision.`));
        return Q
    }
    var SzQ = {
        [Zj1]: 1,
        [XAA]: 2,
        [IAA]: 4,
        [Il]: 8
    };

    function Go4(A, Q) {
        let B = A >> 7,
            G = (A & 124) >> 2,
            Z = (A & 3) << 8 | Q,
            Y = B === 0 ? 1 : -1,
            J, X;
        if (G === 0)
            if (Z === 0) return 0;
            else J = Math.pow(2, -14), X = 0;
        else if (G === 31)
            if (Z === 0) return Y * (1 / 0);
            else return NaN;
        else J = Math.pow(2, G - 15), X = 1;
        return X += Z / 1024, Y * (J * X)
    }

    function l$A(A, Q) {
        let B = IZ[A] & 31;
        if (B < 24) return q3 = 1, B;
        if (B === Zj1 || B === XAA || B === IAA || B === Il) {
            let G = SzQ[B];
            if (q3 = G + 1, Q - A < q3) throw Error(`countLength ${G} greater than remaining buf len.`);
            let Z = A + 1;
            if (G === 1) return IZ[Z];
            else if (G === 2) return Th.getUint16(Z);
            else if (G === 4) return Th.getUint32(Z);
            return Bo4(Th.getBigUint64(Z))
        }
        throw Error(`unexpected minor value ${B}.`)
    }

    function Zo4(A, Q) {
        let B = l$A(A, Q),
            G = q3;
        if (A += G, Q - A < B) throw Error(`string len ${B} greater than remaining buf len.`);
        let Z = PzQ(IZ, A, A + B);
        return q3 = G + B, Z
    }

    function Yo4(A, Q) {
        A += 1;
        let B = [];
        for (let G = A; A < Q;) {
            if (IZ[A] === 255) {
                let I = M7A(B.length);
                return I.set(B, 0), q3 = A - G + 2, PzQ(I, 0, I.length)
            }
            let Z = (IZ[A] & 224) >> 5,
                Y = IZ[A] & 31;
            if (Z !== Xl) throw Error(`unexpected major type ${Z} in indefinite string.`);
            if (Y === Yj1) throw Error("nested indefinite string.");
            let J = Ij1(A, Q);
            A += q3;
            for (let I = 0; I < J.length; ++I) B.push(J[I])
        }
        throw Error("expected break marker.")
    }

    function Ij1(A, Q) {
        let B = l$A(A, Q),
            G = q3;
        if (A += G, Q - A < B) throw Error(`unstructured byte string len ${B} greater than remaining buf len.`);
        let Z = IZ.subarray(A, A + B);
        return q3 = G + B, Z
    }

    function Jo4(A, Q) {
        A += 1;
        let B = [];
        for (let G = A; A < Q;) {
            if (IZ[A] === 255) {
                let I = M7A(B.length);
                return I.set(B, 0), q3 = A - G + 2, I
            }
            let Z = (IZ[A] & 224) >> 5,
                Y = IZ[A] & 31;
            if (Z !== JAA) throw Error(`unexpected major type ${Z} in indefinite string.`);
            if (Y === Yj1) throw Error("nested indefinite string.");
            let J = Ij1(A, Q);
            A += q3;
            for (let I = 0; I < J.length; ++I) B.push(J[I])
        }
        throw Error("expected break marker.")
    }

    function Xo4(A, Q) {
        let B = l$A(A, Q),
            G = q3;
        A += G;
        let Z = A,
            Y = Array(B);
        for (let J = 0; J < B; ++J) {
            let X = Ph(A, Q),
                I = q3;
            Y[J] = X, A += I
        }
        return q3 = G + (A - Z), Y
    }

    function Io4(A, Q) {
        A += 1;
        let B = [];
        for (let G = A; A < Q;) {
            if (IZ[A] === 255) return q3 = A - G + 2, B;
            let Z = Ph(A, Q);
            A += q3, B.push(Z)
        }
        throw Error("expected break marker.")
    }

    function Wo4(A, Q) {
        let B = l$A(A, Q),
            G = q3;
        A += G;
        let Z = A,
            Y = {};
        for (let J = 0; J < B; ++J) {
            if (A >= Q) throw Error("unexpected end of map payload.");
            let X = (IZ[A] & 224) >> 5;
            if (X !== Xl) throw Error(`unexpected major type ${X} for map key at index ${A}.`);
            let I = Ph(A, Q);
            A += q3;
            let W = Ph(A, Q);
            A += q3, Y[I] = W
        }
        return q3 = G + (A - Z), Y
    }

    function Ko4(A, Q) {
        A += 1;
        let B = A,
            G = {};
        for (; A < Q;) {
            if (A >= Q) throw Error("unexpected end of map payload.");
            if (IZ[A] === 255) return q3 = A - B + 2, G;
            let Z = (IZ[A] & 224) >> 5;
            if (Z !== Xl) throw Error(`unexpected major type ${Z} for map key.`);
            let Y = Ph(A, Q);
            A += q3;
            let J = Ph(A, Q);
            A += q3, G[Y] = J
        }
        throw Error("expected break marker.")
    }

    function Vo4(A, Q) {
        let B = IZ[A] & 31;
        switch (B) {
            case Bj1:
            case jzQ:
                return q3 = 1, B === Bj1;
            case TzQ:
                return q3 = 1, null;
            case ta4:
                return q3 = 1, null;
            case XAA:
                if (Q - A < 3) throw Error("incomplete float16 at end of buf.");
                return q3 = 3, Go4(IZ[A + 1], IZ[A + 2]);
            case IAA:
                if (Q - A < 5) throw Error("incomplete float32 at end of buf.");
                return q3 = 5, Th.getFloat32(A + 1);
            case Il:
                if (Q - A < 9) throw Error("incomplete float64 at end of buf.");
                return q3 = 9, Th.getFloat64(A + 1);
            default:
                throw Error(`unexpected minor value ${B}.`)
        }
    }

    function Aj1(A) {
        if (typeof A === "number") return A;
        let Q = Number(A);
        if (Number.MIN_SAFE_INTEGER <= Q && Q <= Number.MAX_SAFE_INTEGER) return Q;
        return A
    }
    var LzQ = typeof Buffer < "u",
        Ho4 = 2048,
        E6 = M7A(Ho4),
        jh = new DataView(E6.buffer, E6.byteOffset, E6.byteLength),
        g9 = 0;

    function Qj1(A) {
        if (E6.byteLength - g9 < A)
            if (g9 < 16000000) Gj1(Math.max(E6.byteLength * 4, E6.byteLength + A));
            else Gj1(E6.byteLength + A + 16000000)
    }

    function OzQ() {
        let A = M7A(g9);
        return A.set(E6.subarray(0, g9), 0), g9 = 0, A
    }

    function Gj1(A) {
        let Q = E6;
        if (E6 = M7A(A), Q)
            if (Q.copy) Q.copy(E6, 0, 0, Q.byteLength);
            else E6.set(Q, 0);
        jh = new DataView(E6.buffer, E6.byteOffset, E6.byteLength)
    }

    function _h(A, Q) {
        if (Q < 24) E6[g9++] = A << 5 | Q;
        else if (Q < 256) E6[g9++] = A << 5 | 24, E6[g9++] = Q;
        else if (Q < 65536) E6[g9++] = A << 5 | XAA, jh.setUint16(g9, Q), g9 += 2;
        else if (Q < 4294967296) E6[g9++] = A << 5 | IAA, jh.setUint32(g9, Q), g9 += 4;
        else E6[g9++] = A << 5 | Il, jh.setBigUint64(g9, typeof Q === "bigint" ? Q : BigInt(Q)), g9 += 8
    }

    function Do4(A) {
        let Q = [A];
        while (Q.length) {
            let B = Q.pop();
            if (Qj1(typeof B === "string" ? B.length * 4 : 64), typeof B === "string") {
                if (LzQ) _h(Xl, Buffer.byteLength(B)), g9 += E6.write(B, g9);
                else {
                    let G = MzQ.fromUtf8(B);
                    _h(Xl, G.byteLength), E6.set(G, g9), g9 += G.byteLength
                }
                continue
            } else if (typeof B === "number") {
                if (Number.isInteger(B)) {
                    let G = B >= 0,
                        Z = G ? ylA : vlA,
                        Y = G ? B : -B - 1;
                    if (Y < 24) E6[g9++] = Z << 5 | Y;
                    else if (Y < 256) E6[g9++] = Z << 5 | 24, E6[g9++] = Y;
                    else if (Y < 65536) E6[g9++] = Z << 5 | XAA, E6[g9++] = Y >> 8, E6[g9++] = Y;
                    else if (Y < 4294967296) E6[g9++] = Z << 5 | IAA, jh.setUint32(g9, Y), g9 += 4;
                    else E6[g9++] = Z << 5 | Il, jh.setBigUint64(g9, BigInt(Y)), g9 += 8;
                    continue
                }
                E6[g9++] = e_1 << 5 | Il, jh.setFloat64(g9, B), g9 += 8;
                continue
            } else if (typeof B === "bigint") {
                let G = B >= 0,
                    Z = G ? ylA : vlA,
                    Y = G ? B : -B - BigInt(1),
                    J = Number(Y);
                if (J < 24) E6[g9++] = Z << 5 | J;
                else if (J < 256) E6[g9++] = Z << 5 | 24, E6[g9++] = J;
                else if (J < 65536) E6[g9++] = Z << 5 | XAA, E6[g9++] = J >> 8, E6[g9++] = J & 255;
                else if (J < 4294967296) E6[g9++] = Z << 5 | IAA, jh.setUint32(g9, J), g9 += 4;
                else if (Y < BigInt("18446744073709551616")) E6[g9++] = Z << 5 | Il, jh.setBigUint64(g9, Y), g9 += 8;
                else {
                    let X = Y.toString(2),
                        I = new Uint8Array(Math.ceil(X.length / 8)),
                        W = Y,
                        K = 0;
                    while (I.byteLength - ++K >= 0) I[I.byteLength - K] = Number(W & BigInt(255)), W >>= BigInt(8);
                    if (Qj1(I.byteLength * 2), E6[g9++] = G ? 194 : 195, LzQ) _h(JAA, Buffer.byteLength(I));
                    else _h(JAA, I.byteLength);
                    E6.set(I, g9), g9 += I.byteLength
                }
                continue
            } else if (B === null) {
                E6[g9++] = e_1 << 5 | TzQ;
                continue
            } else if (typeof B === "boolean") {
                E6[g9++] = e_1 << 5 | (B ? Bj1 : jzQ);
                continue
            } else if (typeof B > "u") throw Error("@smithy/core/cbor: client may not serialize undefined value.");
            else if (Array.isArray(B)) {
                for (let G = B.length - 1; G >= 0; --G) Q.push(B[G]);
                _h(p$A, B.length);
                continue
            } else if (typeof B.byteLength === "number") {
                Qj1(B.length * 2), _h(JAA, B.length), E6.set(B, g9), g9 += B.byteLength;
                continue
            } else if (typeof B === "object") {
                if (B instanceof klA.NumericValue) {
                    let Z = B.string.indexOf("."),
                        Y = Z === -1 ? 0 : Z - B.string.length + 1,
                        J = BigInt(B.string.replace(".", ""));
                    E6[g9++] = 196, Q.push(J), Q.push(Y), _h(p$A, 2);
                    continue
                }
                if (B[Jj1])
                    if ("tag" in B && "value" in B) {
                        Q.push(B.value), _h(_zQ, B.tag);
                        continue
                    } else throw Error("tag encountered with missing fields, need 'tag' and 'value', found: " + JSON.stringify(B));
                let G = Object.keys(B);
                for (let Z = G.length - 1; Z >= 0; --Z) {
                    let Y = G[Z];
                    Q.push(B[Y]), Q.push(Y)
                }
                _h(SlA, G.length);
                continue
            }
            throw Error(`data type ${B?.constructor?.name??typeof B} not compatible for encoding.`)
        }
    }
    var blA = {
            deserialize(A) {
                return Qo4(A), Ph(0, A.length)
            },
            serialize(A) {
                try {
                    return Do4(A), OzQ()
                } catch (Q) {
                    throw OzQ(), Q
                }
            },
            resizeEncodingBuffer(A) {
                Gj1(A)
            }
        },
        xzQ = (A, Q) => {
            return c$A.collectBody(A, Q).then(async (B) => {
                if (B.length) try {
                    return blA.deserialize(B)
                } catch (G) {
                    throw Object.defineProperty(G, "$responseBodyText", {
                        value: Q.utf8Encoder(B)
                    }), G
                }
                return {}
            })
        },
        xlA = (A) => {
            return Xj1({
                tag: 1,
                value: A.getTime() / 1000
            })
        },
        Fo4 = async (A, Q) => {
            let B = await xzQ(A, Q);
            return B.message = B.message ?? B.Message, B
        }, yzQ = (A, Q) => {
            let B = (Z) => {
                let Y = Z;
                if (typeof Y === "number") Y = Y.toString();
                if (Y.indexOf(",") >= 0) Y = Y.split(",")[0];
                if (Y.indexOf(":") >= 0) Y = Y.split(":")[0];
                if (Y.indexOf("#") >= 0) Y = Y.split("#")[1];
                return Y
            };
            if (Q.__type !== void 0) return B(Q.__type);
            let G = Object.keys(Q).find((Z) => Z.toLowerCase() === "code");
            if (G && Q[G] !== void 0) return B(Q[G])
        }, Eo4 = (A) => {
            if (String(A.headers["smithy-protocol"]).toLowerCase() !== "rpc-v2-cbor") throw Error("Malformed RPCv2 CBOR response, status: " + A.statusCode)
        }, zo4 = async (A, Q, B, G, Z) => {
            let {
                hostname: Y,
                protocol: J = "https",
                port: X,
                path: I
            } = await A.endpoint(), W = {
                protocol: J,
                hostname: Y,
                port: X,
                method: "POST",
                path: I.endsWith("/") ? I.slice(0, -1) + B : I + B,
                headers: {
                    ...Q
                }
            };
            if (G !== void 0) W.hostname = G;
            if (Z !== void 0) {
                W.body = Z;
                try {
                    W.headers["content-length"] = String(ra4.calculateBodyLength(Z))
                } catch (K) {}
            }
            return new oa4.HttpRequest(W)
        };
    class Wj1 extends c$A.SerdeContext {
        createSerializer() {
            let A = new Kj1;
            return A.setSerdeContext(this.serdeContext), A
        }
        createDeserializer() {
            let A = new Vj1;
            return A.setSerdeContext(this.serdeContext), A
        }
    }
    class Kj1 extends c$A.SerdeContext {
        value;
        write(A, Q) {
            this.value = this.serialize(A, Q)
        }
        serialize(A, Q) {
            let B = O7A.NormalizedSchema.of(A);
            if (Q == null) {
                if (B.isIdempotencyToken()) return klA.generateIdempotencyToken();
                return Q
            }
            if (B.isBlobSchema()) {
                if (typeof Q === "string") return (this.serdeContext?.base64Decoder ?? RzQ.fromBase64)(Q);
                return Q
            }
            if (B.isTimestampSchema()) {
                if (typeof Q === "number" || typeof Q === "bigint") return xlA(new Date(Number(Q) / 1000 | 0));
                return xlA(Q)
            }
            if (typeof Q === "function" || typeof Q === "object") {
                let G = Q;
                if (B.isListSchema() && Array.isArray(G)) {
                    let Y = !!B.getMergedTraits().sparse,
                        J = [],
                        X = 0;
                    for (let I of G) {
                        let W = this.serialize(B.getValueSchema(), I);
                        if (W != null || Y) J[X++] = W
                    }
                    return J
                }
                if (G instanceof Date) return xlA(G);
                let Z = {};
                if (B.isMapSchema()) {
                    let Y = !!B.getMergedTraits().sparse;
                    for (let J of Object.keys(G)) {
                        let X = this.serialize(B.getValueSchema(), G[J]);
                        if (X != null || Y) Z[J] = X
                    }
                } else if (B.isStructSchema())
                    for (let [Y, J] of B.structIterator()) {
                        let X = this.serialize(J, G[Y]);
                        if (X != null) Z[Y] = X
                    } else if (B.isDocumentSchema())
                        for (let Y of Object.keys(G)) Z[Y] = this.serialize(B.getValueSchema(), G[Y]);
                return Z
            }
            return Q
        }
        flush() {
            let A = blA.serialize(this.value);
            return this.value = void 0, A
        }
    }
    class Vj1 extends c$A.SerdeContext {
        read(A, Q) {
            let B = blA.deserialize(Q);
            return this.readValue(A, B)
        }
        readValue(A, Q) {
            let B = O7A.NormalizedSchema.of(A);
            if (B.isTimestampSchema() && typeof Q === "number") return klA._parseEpochTimestamp(Q);
            if (B.isBlobSchema()) {
                if (typeof Q === "string") return (this.serdeContext?.base64Decoder ?? RzQ.fromBase64)(Q);
                return Q
            }
            if (typeof Q > "u" || typeof Q === "boolean" || typeof Q === "number" || typeof Q === "string" || typeof Q === "bigint" || typeof Q === "symbol") return Q;
            else if (typeof Q === "function" || typeof Q === "object") {
                if (Q === null) return null;
                if ("byteLength" in Q) return Q;
                if (Q instanceof Date) return Q;
                if (B.isDocumentSchema()) return Q;
                if (B.isListSchema()) {
                    let Z = [],
                        Y = B.getValueSchema(),
                        J = !!B.getMergedTraits().sparse;
                    for (let X of Q) {
                        let I = this.readValue(Y, X);
                        if (I != null || J) Z.push(I)
                    }
                    return Z
                }
                let G = {};
                if (B.isMapSchema()) {
                    let Z = !!B.getMergedTraits().sparse,
                        Y = B.getValueSchema();
                    for (let J of Object.keys(Q)) {
                        let X = this.readValue(Y, Q[J]);
                        if (X != null || Z) G[J] = X
                    }
                } else if (B.isStructSchema())
                    for (let [Z, Y] of B.structIterator()) {
                        let J = this.readValue(Y, Q[Z]);
                        if (J != null) G[Z] = J
                    }
                return G
            } else return Q
        }
    }
    class vzQ extends c$A.RpcProtocol {
        codec = new Wj1;
        serializer = this.codec.createSerializer();
        deserializer = this.codec.createDeserializer();
        constructor({
            defaultNamespace: A
        }) {
            super({
                defaultNamespace: A
            })
        }
        getShapeId() {
            return "smithy.protocols#rpcv2Cbor"
        }
        getPayloadCodec() {
            return this.codec
        }
        async serializeRequest(A, Q, B) {
            let G = await super.serializeRequest(A, Q, B);
            if (Object.assign(G.headers, {
                    "content-type": this.getDefaultContentType(),
                    "smithy-protocol": "rpc-v2-cbor",
                    accept: this.getDefaultContentType()
                }), O7A.deref(A.input) === "unit") delete G.body, delete G.headers["content-type"];
            else {
                if (!G.body) this.serializer.write(15, {}), G.body = this.serializer.flush();
                try {
                    G.headers["content-length"] = String(G.body.byteLength)
                } catch (X) {}
            }
            let {
                service: Z,
                operation: Y
            } = sa4.getSmithyContext(B), J = `/service/${Z}/operation/${Y}`;
            if (G.path.endsWith("/")) G.path += J.slice(1);
            else G.path += J;
            return G
        }
        async deserializeResponse(A, Q, B) {
            return super.deserializeResponse(A, Q, B)
        }
        async handleError(A, Q, B, G, Z) {
            let Y = yzQ(B, G) ?? "Unknown",
                J = this.options.defaultNamespace;
            if (Y.includes("#"))[J] = Y.split("#");
            let X = {
                    $metadata: Z,
                    $fault: B.statusCode <= 500 ? "client" : "server"
                },
                I = O7A.TypeRegistry.for(J),
                W;
            try {
                W = I.getSchema(Y)
            } catch (E) {
                if (G.Message) G.message = G.Message;
                let z = O7A.TypeRegistry.for("smithy.ts.sdk.synthetic." + J),
                    $ = z.getBaseException();
                if ($) {
                    let L = z.getErrorCtor($);
                    throw Object.assign(new L({
                        name: Y
                    }), X, G)
                }
                throw Object.assign(Error(Y), X, G)
            }
            let K = O7A.NormalizedSchema.of(W),
                V = I.getErrorCtor(W),
                H = G.message ?? G.Message ?? "Unknown",
                D = new V(H),
                F = {};
            for (let [E, z] of K.structIterator()) F[E] = this.deserializer.readValue(z, G[E]);
            throw Object.assign(D, X, {
                $fault: K.getMergedTraits().error,
                message: H
            }, F)
        }
        getDefaultContentType() {
            return "application/cbor"
        }
    }
    Co4.CborCodec = Wj1;
    Co4.CborShapeDeserializer = Vj1;
    Co4.CborShapeSerializer = Kj1;
    Co4.SmithyRpcV2CborProtocol = vzQ;
    Co4.buildHttpRpcRequest = zo4;
    Co4.cbor = blA;
    Co4.checkCborResponse = Eo4;
    Co4.dateToTag = xlA;
    Co4.loadSmithyRpcV2CborErrorCode = yzQ;
    Co4.parseCborBody = xzQ;
    Co4.parseCborErrorBody = Fo4;
    Co4.tag = Xj1;
    Co4.tagSymbol = Jj1
});
