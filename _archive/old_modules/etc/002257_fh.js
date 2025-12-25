var fh = U((j86) => {
    var DqQ = Hj1(),
        hG = vJ(),
        bh = wj1(),
        sD = LU(),
        NH = NU(),
        WUA = Lj1(),
        EqQ = kG(),
        cO = Rj1();
    class m7A {
        queryCompat;
        constructor(A = !1) {
            this.queryCompat = A
        }
        resolveRestContentType(A, Q) {
            let B = Q.getMemberSchemas(),
                G = Object.values(B).find((Z) => {
                    return !!Z.getMergedTraits().httpPayload
                });
            if (G) {
                let Z = G.getMergedTraits().mediaType;
                if (Z) return Z;
                else if (G.isStringSchema()) return "text/plain";
                else if (G.isBlobSchema()) return "application/octet-stream";
                else return A
            } else if (!Q.isUnitSchema()) {
                if (Object.values(B).find((Y) => {
                        let {
                            httpQuery: J,
                            httpQueryParams: X,
                            httpHeader: I,
                            httpLabel: W,
                            httpPrefixHeaders: K
                        } = Y.getMergedTraits();
                        return !J && !X && !I && !W && K === void 0
                    })) return A
            }
        }
        async getErrorSchemaOrThrowBaseException(A, Q, B, G, Z, Y) {
            let J = Q,
                X = A;
            if (A.includes("#"))[J, X] = A.split("#");
            let I = {
                    $metadata: Z,
                    $fault: B.statusCode < 500 ? "client" : "server"
                },
                W = hG.TypeRegistry.for(J);
            try {
                return {
                    errorSchema: Y?.(W, X) ?? W.getSchema(A),
                    errorMetadata: I
                }
            } catch (K) {
                G.message = G.message ?? G.Message ?? "UnknownError";
                let V = hG.TypeRegistry.for("smithy.ts.sdk.synthetic." + J),
                    H = V.getBaseException();
                if (H) {
                    let D = V.getErrorCtor(H) ?? Error;
                    throw this.decorateServiceException(Object.assign(new D({
                        name: X
                    }), I), G)
                }
                throw this.decorateServiceException(Object.assign(Error(X), I), G)
            }
        }
        decorateServiceException(A, Q = {}) {
            if (this.queryCompat) {
                let B = A.Message ?? Q.Message,
                    G = bh.decorateServiceException(A, Q);
                if (B) G.Message = B, G.message = B;
                return G
            }
            return bh.decorateServiceException(A, Q)
        }
        setQueryCompatError(A, Q) {
            let B = Q.headers?.["x-amzn-query-error"];
            if (A !== void 0 && B != null) {
                let [G, Z] = B.split(";"), Y = Object.entries(A), J = {
                    Code: G,
                    Type: Z
                };
                Object.assign(A, J);
                for (let [X, I] of Y) J[X] = I;
                delete J.__type, A.Error = J
            }
        }
        queryCompatOutput(A, Q) {
            if (A.Error) Q.Error = A.Error;
            if (A.Type) Q.Type = A.Type;
            if (A.Code) Q.Code = A.Code
        }
    }
    class zqQ extends DqQ.SmithyRpcV2CborProtocol {
        awsQueryCompatible;
        mixin;
        constructor({
            defaultNamespace: A,
            awsQueryCompatible: Q
        }) {
            super({
                defaultNamespace: A
            });
            this.awsQueryCompatible = !!Q, this.mixin = new m7A(this.awsQueryCompatible)
        }
        async serializeRequest(A, Q, B) {
            let G = await super.serializeRequest(A, Q, B);
            if (this.awsQueryCompatible) G.headers["x-amzn-query-mode"] = "true";
            return G
        }
        async handleError(A, Q, B, G, Z) {
            if (this.awsQueryCompatible) this.mixin.setQueryCompatError(G, B);
            let Y = DqQ.loadSmithyRpcV2CborErrorCode(B, G) ?? "Unknown",
                {
                    errorSchema: J,
                    errorMetadata: X
                } = await this.mixin.getErrorSchemaOrThrowBaseException(Y, this.options.defaultNamespace, B, G, Z),
                I = hG.NormalizedSchema.of(J),
                W = G.message ?? G.Message ?? "Unknown",
                V = new(hG.TypeRegistry.for(J[1]).getErrorCtor(J) ?? Error)(W),
                H = {};
            for (let [D, F] of I.structIterator()) H[D] = this.deserializer.readValue(F, G[D]);
            if (this.awsQueryCompatible) this.mixin.queryCompatOutput(G, H);
            throw this.mixin.decorateServiceException(Object.assign(V, X, {
                $fault: I.getMergedTraits().error,
                message: W
            }, H), G)
        }
    }
    var q86 = (A) => {
            if (A == null) return A;
            if (typeof A === "number" || typeof A === "bigint") {
                let Q = Error(`Received number ${A} where a string was expected.`);
                return Q.name = "Warning", console.warn(Q), String(A)
            }
            if (typeof A === "boolean") {
                let Q = Error(`Received boolean ${A} where a string was expected.`);
                return Q.name = "Warning", console.warn(Q), String(A)
            }
            return A
        },
        N86 = (A) => {
            if (A == null) return A;
            if (typeof A === "string") {
                let Q = A.toLowerCase();
                if (A !== "" && Q !== "false" && Q !== "true") {
                    let B = Error(`Received string "${A}" where a boolean was expected.`);
                    B.name = "Warning", console.warn(B)
                }
                return A !== "" && Q !== "false"
            }
            return A
        },
        L86 = (A) => {
            if (A == null) return A;
            if (typeof A === "string") {
                let Q = Number(A);
                if (Q.toString() !== A) {
                    let B = Error(`Received string "${A}" where a number was expected.`);
                    return B.name = "Warning", console.warn(B), A
                }
                return Q
            }
            return A
        };
    class El {
        serdeContext;
        setSerdeContext(A) {
            this.serdeContext = A
        }
    }

    function O86(A, Q, B) {
        if (B?.source) {
            let G = B.source;
            if (typeof Q === "number") {
                if (Q > Number.MAX_SAFE_INTEGER || Q < Number.MIN_SAFE_INTEGER || G !== String(Q))
                    if (G.includes(".")) return new NH.NumericValue(G, "bigDecimal");
                    else return BigInt(G)
            }
        }
        return Q
    }
    var CqQ = (A, Q) => bh.collectBody(A, Q).then((B) => (Q?.utf8Encoder ?? EqQ.toUtf8)(B)),
        yP1 = (A, Q) => CqQ(A, Q).then((B) => {
            if (B.length) try {
                return JSON.parse(B)
            } catch (G) {
                if (G?.name === "SyntaxError") Object.defineProperty(G, "$responseBodyText", {
                    value: B
                });
                throw G
            }
            return {}
        }),
        M86 = async (A, Q) => {
            let B = await yP1(A, Q);
            return B.message = B.message ?? B.Message, B
        }, vP1 = (A, Q) => {
            let B = (Y, J) => Object.keys(Y).find((X) => X.toLowerCase() === J.toLowerCase()),
                G = (Y) => {
                    let J = Y;
                    if (typeof J === "number") J = J.toString();
                    if (J.indexOf(",") >= 0) J = J.split(",")[0];
                    if (J.indexOf(":") >= 0) J = J.split(":")[0];
                    if (J.indexOf("#") >= 0) J = J.split("#")[1];
                    return J
                },
                Z = B(A.headers, "x-amzn-errortype");
            if (Z !== void 0) return G(A.headers[Z]);
            if (Q && typeof Q === "object") {
                let Y = B(Q, "code");
                if (Y && Q[Y] !== void 0) return G(Q[Y]);
                if (Q.__type !== void 0) return G(Q.__type)
            }
        };
    class kP1 extends El {
        settings;
        constructor(A) {
            super();
            this.settings = A
        }
        async read(A, Q) {
            return this._read(A, typeof Q === "string" ? JSON.parse(Q, O86) : await yP1(Q, this.serdeContext))
        }
        readObject(A, Q) {
            return this._read(A, Q)
        }
        _read(A, Q) {
            let B = Q !== null && typeof Q === "object",
                G = hG.NormalizedSchema.of(A);
            if (G.isListSchema() && Array.isArray(Q)) {
                let Y = G.getValueSchema(),
                    J = [],
                    X = !!G.getMergedTraits().sparse;
                for (let I of Q)
                    if (X || I != null) J.push(this._read(Y, I));
                return J
            } else if (G.isMapSchema() && B) {
                let Y = G.getValueSchema(),
                    J = {},
                    X = !!G.getMergedTraits().sparse;
                for (let [I, W] of Object.entries(Q))
                    if (X || W != null) J[I] = this._read(Y, W);
                return J
            } else if (G.isStructSchema() && B) {
                let Y = {};
                for (let [J, X] of G.structIterator()) {
                    let I = this.settings.jsonName ? X.getMergedTraits().jsonName ?? J : J,
                        W = this._read(X, Q[I]);
                    if (W != null) Y[J] = W
                }
                return Y
            }
            if (G.isBlobSchema() && typeof Q === "string") return WUA.fromBase64(Q);
            let Z = G.getMergedTraits().mediaType;
            if (G.isStringSchema() && typeof Q === "string" && Z) {
                if (Z === "application/json" || Z.endsWith("+json")) return NH.LazyJsonString.from(Q)
            }
            if (G.isTimestampSchema() && Q != null) switch (sD.determineTimestampFormat(G, this.settings)) {
                case 5:
                    return NH.parseRfc3339DateTimeWithOffset(Q);
                case 6:
                    return NH.parseRfc7231DateTime(Q);
                case 7:
                    return NH.parseEpochTimestamp(Q);
                default:
                    return console.warn("Missing timestamp format, parsing value with Date constructor:", Q), new Date(Q)
            }
            if (G.isBigIntegerSchema() && (typeof Q === "number" || typeof Q === "string")) return BigInt(Q);
            if (G.isBigDecimalSchema() && Q != null) {
                if (Q instanceof NH.NumericValue) return Q;
                let Y = Q;
                if (Y.type === "bigDecimal" && "string" in Y) return new NH.NumericValue(Y.string, Y.type);
                return new NH.NumericValue(String(Q), "bigDecimal")
            }
            if (G.isNumericSchema() && typeof Q === "string") switch (Q) {
                case "Infinity":
                    return 1 / 0;
                case "-Infinity":
                    return -1 / 0;
                case "NaN":
                    return NaN
            }
            if (G.isDocumentSchema())
                if (B) {
                    let Y = Array.isArray(Q) ? [] : {};
                    for (let [J, X] of Object.entries(Q))
                        if (X instanceof NH.NumericValue) Y[J] = X;
                        else Y[J] = this._read(G, X);
                    return Y
                } else return structuredClone(Q);
            return Q
        }
    }
    var FqQ = String.fromCharCode(925);
    class $qQ {
        values = new Map;
        counter = 0;
        stage = 0;
        createReplacer() {
            if (this.stage === 1) throw Error("@aws-sdk/core/protocols - JsonReplacer already created.");
            if (this.stage === 2) throw Error("@aws-sdk/core/protocols - JsonReplacer exhausted.");
            return this.stage = 1, (A, Q) => {
                if (Q instanceof NH.NumericValue) {
                    let B = `${FqQ+"nv"+this.counter++}_` + Q.string;
                    return this.values.set(`"${B}"`, Q.string), B
                }
                if (typeof Q === "bigint") {
                    let B = Q.toString(),
                        G = `${FqQ+"b"+this.counter++}_` + B;
                    return this.values.set(`"${G}"`, B), G
                }
                return Q
            }
        }
        replaceInJson(A) {
            if (this.stage === 0) throw Error("@aws-sdk/core/protocols - JsonReplacer not created yet.");
            if (this.stage === 2) throw Error("@aws-sdk/core/protocols - JsonReplacer exhausted.");
            if (this.stage = 2, this.counter === 0) return A;
            for (let [Q, B] of this.values) A = A.replace(Q, B);
            return A
        }
    }
    class bP1 extends El {
        settings;
        buffer;
        rootSchema;
        constructor(A) {
            super();
            this.settings = A
        }
        write(A, Q) {
            this.rootSchema = hG.NormalizedSchema.of(A), this.buffer = this._write(this.rootSchema, Q)
        }
        writeDiscriminatedDocument(A, Q) {
            if (this.write(A, Q), typeof this.buffer === "object") this.buffer.__type = hG.NormalizedSchema.of(A).getName(!0)
        }
        flush() {
            let {
                rootSchema: A
            } = this;
            if (this.rootSchema = void 0, A?.isStructSchema() || A?.isDocumentSchema()) {
                let Q = new $qQ;
                return Q.replaceInJson(JSON.stringify(this.buffer, Q.createReplacer(), 0))
            }
            return this.buffer
        }
        _write(A, Q, B) {
            let G = Q !== null && typeof Q === "object",
                Z = hG.NormalizedSchema.of(A);
            if (Z.isListSchema() && Array.isArray(Q)) {
                let Y = Z.getValueSchema(),
                    J = [],
                    X = !!Z.getMergedTraits().sparse;
                for (let I of Q)
                    if (X || I != null) J.push(this._write(Y, I));
                return J
            } else if (Z.isMapSchema() && G) {
                let Y = Z.getValueSchema(),
                    J = {},
                    X = !!Z.getMergedTraits().sparse;
                for (let [I, W] of Object.entries(Q))
                    if (X || W != null) J[I] = this._write(Y, W);
                return J
            } else if (Z.isStructSchema() && G) {
                let Y = {};
                for (let [J, X] of Z.structIterator()) {
                    let I = this.settings.jsonName ? X.getMergedTraits().jsonName ?? J : J,
                        W = this._write(X, Q[J], Z);
                    if (W !== void 0) Y[I] = W
                }
                return Y
            }
            if (Q === null && B?.isStructSchema()) return;
            if (Z.isBlobSchema() && (Q instanceof Uint8Array || typeof Q === "string") || Z.isDocumentSchema() && Q instanceof Uint8Array) {
                if (Z === this.rootSchema) return Q;
                return (this.serdeContext?.base64Encoder ?? WUA.toBase64)(Q)
            }
            if ((Z.isTimestampSchema() || Z.isDocumentSchema()) && Q instanceof Date) switch (sD.determineTimestampFormat(Z, this.settings)) {
                case 5:
                    return Q.toISOString().replace(".000Z", "Z");
                case 6:
                    return NH.dateToUtcString(Q);
                case 7:
                    return Q.getTime() / 1000;
                default:
                    return console.warn("Missing timestamp format, using epoch seconds", Q), Q.getTime() / 1000
            }
            if (Z.isNumericSchema() && typeof Q === "number") {
                if (Math.abs(Q) === 1 / 0 || isNaN(Q)) return String(Q)
            }
            if (Z.isStringSchema()) {
                if (typeof Q > "u" && Z.isIdempotencyToken()) return NH.generateIdempotencyToken();
                let Y = Z.getMergedTraits().mediaType;
                if (Q != null && Y) {
                    if (Y === "application/json" || Y.endsWith("+json")) return NH.LazyJsonString.from(Q)
                }
            }
            if (Z.isDocumentSchema())
                if (G) {
                    let Y = Array.isArray(Q) ? [] : {};
                    for (let [J, X] of Object.entries(Q))
                        if (X instanceof NH.NumericValue) Y[J] = X;
                        else Y[J] = this._write(Z, X);
                    return Y
                } else return structuredClone(Q);
            return Q
        }
    }
    class ZiA extends El {
        settings;
        constructor(A) {
            super();
            this.settings = A
        }
        createSerializer() {
            let A = new bP1(this.settings);
            return A.setSerdeContext(this.serdeContext), A
        }
        createDeserializer() {
            let A = new kP1(this.settings);
            return A.setSerdeContext(this.serdeContext), A
        }
    }
    class YiA extends sD.RpcProtocol {
        serializer;
        deserializer;
        serviceTarget;
        codec;
        mixin;
        awsQueryCompatible;
        constructor({
            defaultNamespace: A,
            serviceTarget: Q,
            awsQueryCompatible: B
        }) {
            super({
                defaultNamespace: A
            });
            this.serviceTarget = Q, this.codec = new ZiA({
                timestampFormat: {
                    useTrait: !0,
                    default: 7
                },
                jsonName: !1
            }), this.serializer = this.codec.createSerializer(), this.deserializer = this.codec.createDeserializer(), this.awsQueryCompatible = !!B, this.mixin = new m7A(this.awsQueryCompatible)
        }
        async serializeRequest(A, Q, B) {
            let G = await super.serializeRequest(A, Q, B);
            if (!G.path.endsWith("/")) G.path += "/";
            if (Object.assign(G.headers, {
                    "content-type": `application/x-amz-json-${this.getJsonRpcVersion()}`,
                    "x-amz-target": `${this.serviceTarget}.${A.name}`
                }), this.awsQueryCompatible) G.headers["x-amzn-query-mode"] = "true";
            if (hG.deref(A.input) === "unit" || !G.body) G.body = "{}";
            return G
        }
        getPayloadCodec() {
            return this.codec
        }
        async handleError(A, Q, B, G, Z) {
            if (this.awsQueryCompatible) this.mixin.setQueryCompatError(G, B);
            let Y = vP1(B, G) ?? "Unknown",
                {
                    errorSchema: J,
                    errorMetadata: X
                } = await this.mixin.getErrorSchemaOrThrowBaseException(Y, this.options.defaultNamespace, B, G, Z),
                I = hG.NormalizedSchema.of(J),
                W = G.message ?? G.Message ?? "Unknown",
                V = new(hG.TypeRegistry.for(J[1]).getErrorCtor(J) ?? Error)(W),
                H = {};
            for (let [D, F] of I.structIterator()) {
                let E = F.getMergedTraits().jsonName ?? D;
                H[D] = this.codec.createDeserializer().readObject(F, G[E])
            }
            if (this.awsQueryCompatible) this.mixin.queryCompatOutput(G, H);
            throw this.mixin.decorateServiceException(Object.assign(V, X, {
                $fault: I.getMergedTraits().error,
                message: W
            }, H), G)
        }
    }
    class UqQ extends YiA {
        constructor({
            defaultNamespace: A,
            serviceTarget: Q,
            awsQueryCompatible: B
        }) {
            super({
                defaultNamespace: A,
                serviceTarget: Q,
                awsQueryCompatible: B
            })
        }
        getShapeId() {
            return "aws.protocols#awsJson1_0"
        }
        getJsonRpcVersion() {
            return "1.0"
        }
        getDefaultContentType() {
            return "application/x-amz-json-1.0"
        }
    }
    class wqQ extends YiA {
        constructor({
            defaultNamespace: A,
            serviceTarget: Q,
            awsQueryCompatible: B
        }) {
            super({
                defaultNamespace: A,
                serviceTarget: Q,
                awsQueryCompatible: B
            })
        }
        getShapeId() {
            return "aws.protocols#awsJson1_1"
        }
        getJsonRpcVersion() {
            return "1.1"
        }
        getDefaultContentType() {
            return "application/x-amz-json-1.1"
        }
    }
    class qqQ extends sD.HttpBindingProtocol {
        serializer;
        deserializer;
        codec;
        mixin = new m7A;
        constructor({
            defaultNamespace: A
        }) {
            super({
                defaultNamespace: A
            });
            let Q = {
                timestampFormat: {
                    useTrait: !0,
                    default: 7
                },
                httpBindings: !0,
                jsonName: !0
            };
            this.codec = new ZiA(Q), this.serializer = new sD.HttpInterceptingShapeSerializer(this.codec.createSerializer(), Q), this.deserializer = new sD.HttpInterceptingShapeDeserializer(this.codec.createDeserializer(), Q)
        }
        getShapeId() {
            return "aws.protocols#restJson1"
        }
        getPayloadCodec() {
            return this.codec
        }
        setSerdeContext(A) {
            this.codec.setSerdeContext(A), super.setSerdeContext(A)
        }
        async serializeRequest(A, Q, B) {
            let G = await super.serializeRequest(A, Q, B),
                Z = hG.NormalizedSchema.of(A.input);
            if (!G.headers["content-type"]) {
                let Y = this.mixin.resolveRestContentType(this.getDefaultContentType(), Z);
                if (Y) G.headers["content-type"] = Y
            }
            if (G.body == null && G.headers["content-type"] === this.getDefaultContentType()) G.body = "{}";
            return G
        }
        async deserializeResponse(A, Q, B) {
            let G = await super.deserializeResponse(A, Q, B),
                Z = hG.NormalizedSchema.of(A.output);
            for (let [Y, J] of Z.structIterator())
                if (J.getMemberTraits().httpPayload && !(Y in G)) G[Y] = null;
            return G
        }
        async handleError(A, Q, B, G, Z) {
            let Y = vP1(B, G) ?? "Unknown",
                {
                    errorSchema: J,
                    errorMetadata: X
                } = await this.mixin.getErrorSchemaOrThrowBaseException(Y, this.options.defaultNamespace, B, G, Z),
                I = hG.NormalizedSchema.of(J),
                W = G.message ?? G.Message ?? "Unknown",
                V = new(hG.TypeRegistry.for(J[1]).getErrorCtor(J) ?? Error)(W);
            await this.deserializeHttpMessage(J, Q, B, G);
            let H = {};
            for (let [D, F] of I.structIterator()) {
                let E = F.getMergedTraits().jsonName ?? D;
                H[D] = this.codec.createDeserializer().readObject(F, G[E])
            }
            throw this.mixin.decorateServiceException(Object.assign(V, X, {
                $fault: I.getMergedTraits().error,
                message: W
            }, H), G)
        }
        getDefaultContentType() {
            return "application/json"
        }
    }
    var R86 = (A) => {
        if (A == null) return;
        if (typeof A === "object" && "__type" in A) delete A.__type;
        return bh.expectUnion(A)
    };
    class JiA extends El {
        settings;
        stringDeserializer;
        constructor(A) {
            super();
            this.settings = A, this.stringDeserializer = new sD.FromStringShapeDeserializer(A)
        }
        setSerdeContext(A) {
            this.serdeContext = A, this.stringDeserializer.setSerdeContext(A)
        }
        read(A, Q, B) {
            let G = hG.NormalizedSchema.of(A),
                Z = G.getMemberSchemas();
            if (G.isStructSchema() && G.isMemberSchema() && !!Object.values(Z).find((I) => {
                    return !!I.getMemberTraits().eventPayload
                })) {
                let I = {},
                    W = Object.keys(Z)[0];
                if (Z[W].isBlobSchema()) I[W] = Q;
                else I[W] = this.read(Z[W], Q);
                return I
            }
            let J = (this.serdeContext?.utf8Encoder ?? EqQ.toUtf8)(Q),
                X = this.parseXml(J);
            return this.readSchema(A, B ? X[B] : X)
        }
        readSchema(A, Q) {
            let B = hG.NormalizedSchema.of(A);
            if (B.isUnitSchema()) return;
            let G = B.getMergedTraits();
            if (B.isListSchema() && !Array.isArray(Q)) return this.readSchema(B, [Q]);
            if (Q == null) return Q;
            if (typeof Q === "object") {
                let Z = !!G.sparse,
                    Y = !!G.xmlFlattened;
                if (B.isListSchema()) {
                    let X = B.getValueSchema(),
                        I = [],
                        W = X.getMergedTraits().xmlName ?? "member",
                        K = Y ? Q : (Q[0] ?? Q)[W],
                        V = Array.isArray(K) ? K : [K];
                    for (let H of V)
                        if (H != null || Z) I.push(this.readSchema(X, H));
                    return I
                }
                let J = {};
                if (B.isMapSchema()) {
                    let X = B.getKeySchema(),
                        I = B.getValueSchema(),
                        W;
                    if (Y) W = Array.isArray(Q) ? Q : [Q];
                    else W = Array.isArray(Q.entry) ? Q.entry : [Q.entry];
                    let K = X.getMergedTraits().xmlName ?? "key",
                        V = I.getMergedTraits().xmlName ?? "value";
                    for (let H of W) {
                        let D = H[K],
                            F = H[V];
                        if (F != null || Z) J[D] = this.readSchema(I, F)
                    }
                    return J
                }
                if (B.isStructSchema()) {
                    for (let [X, I] of B.structIterator()) {
                        let W = I.getMergedTraits(),
                            K = !W.httpPayload ? I.getMemberTraits().xmlName ?? X : W.xmlName ?? I.getName();
                        if (Q[K] != null) J[X] = this.readSchema(I, Q[K])
                    }
                    return J
                }
                if (B.isDocumentSchema()) return Q;
                throw Error(`@aws-sdk/core/protocols - xml deserializer unhandled schema type for ${B.getName(!0)}`)
            }
            if (B.isListSchema()) return [];
            if (B.isMapSchema() || B.isStructSchema()) return {};
            return this.stringDeserializer.read(B, Q)
        }
        parseXml(A) {
            if (A.length) {
                let Q;
                try {
                    Q = cO.parseXML(A)
                } catch (Y) {
                    if (Y && typeof Y === "object") Object.defineProperty(Y, "$responseBodyText", {
                        value: A
                    });
                    throw Y
                }
                let B = "#text",
                    G = Object.keys(Q)[0],
                    Z = Q[G];
                if (Z[B]) Z[G] = Z[B], delete Z[B];
                return bh.getValueFromTextNode(Z)
            }
            return {}
        }
    }
    class NqQ extends El {
        settings;
        buffer;
        constructor(A) {
            super();
            this.settings = A
        }
        write(A, Q, B = "") {
            if (this.buffer === void 0) this.buffer = "";
            let G = hG.NormalizedSchema.of(A);
            if (B && !B.endsWith(".")) B += ".";
            if (G.isBlobSchema()) {
                if (typeof Q === "string" || Q instanceof Uint8Array) this.writeKey(B), this.writeValue((this.serdeContext?.base64Encoder ?? WUA.toBase64)(Q))
            } else if (G.isBooleanSchema() || G.isNumericSchema() || G.isStringSchema()) {
                if (Q != null) this.writeKey(B), this.writeValue(String(Q));
                else if (G.isIdempotencyToken()) this.writeKey(B), this.writeValue(NH.generateIdempotencyToken())
            } else if (G.isBigIntegerSchema()) {
                if (Q != null) this.writeKey(B), this.writeValue(String(Q))
            } else if (G.isBigDecimalSchema()) {
                if (Q != null) this.writeKey(B), this.writeValue(Q instanceof NH.NumericValue ? Q.string : String(Q))
            } else if (G.isTimestampSchema()) {
                if (Q instanceof Date) switch (this.writeKey(B), sD.determineTimestampFormat(G, this.settings)) {
                    case 5:
                        this.writeValue(Q.toISOString().replace(".000Z", "Z"));
                        break;
                    case 6:
                        this.writeValue(bh.dateToUtcString(Q));
                        break;
                    case 7:
                        this.writeValue(String(Q.getTime() / 1000));
                        break
                }
            } else if (G.isDocumentSchema()) throw Error(`@aws-sdk/core/protocols - QuerySerializer unsupported document type ${G.getName(!0)}`);
            else if (G.isListSchema()) {
                if (Array.isArray(Q))
                    if (Q.length === 0) {
                        if (this.settings.serializeEmptyLists) this.writeKey(B), this.writeValue("")
                    } else {
                        let Z = G.getValueSchema(),
                            Y = this.settings.flattenLists || G.getMergedTraits().xmlFlattened,
                            J = 1;
                        for (let X of Q) {
                            if (X == null) continue;
                            let I = this.getKey("member", Z.getMergedTraits().xmlName),
                                W = Y ? `${B}${J}` : `${B}${I}.${J}`;
                            this.write(Z, X, W), ++J
                        }
                    }
            } else if (G.isMapSchema()) {
                if (Q && typeof Q === "object") {
                    let Z = G.getKeySchema(),
                        Y = G.getValueSchema(),
                        J = G.getMergedTraits().xmlFlattened,
                        X = 1;
                    for (let [I, W] of Object.entries(Q)) {
                        if (W == null) continue;
                        let K = this.getKey("key", Z.getMergedTraits().xmlName),
                            V = J ? `${B}${X}.${K}` : `${B}entry.${X}.${K}`,
                            H = this.getKey("value", Y.getMergedTraits().xmlName),
                            D = J ? `${B}${X}.${H}` : `${B}entry.${X}.${H}`;
                        this.write(Z, I, V), this.write(Y, W, D), ++X
                    }
                }
            } else if (G.isStructSchema()) {
                if (Q && typeof Q === "object")
                    for (let [Z, Y] of G.structIterator()) {
                        if (Q[Z] == null && !Y.isIdempotencyToken()) continue;
                        let J = this.getKey(Z, Y.getMergedTraits().xmlName),
                            X = `${B}${J}`;
                        this.write(Y, Q[Z], X)
                    }
            } else if (G.isUnitSchema());
            else throw Error(`@aws-sdk/core/protocols - QuerySerializer unrecognized schema type ${G.getName(!0)}`)
        }
        flush() {
            if (this.buffer === void 0) throw Error("@aws-sdk/core/protocols - QuerySerializer cannot flush with nothing written to buffer.");
            let A = this.buffer;
            return delete this.buffer, A
        }
        getKey(A, Q) {
            let B = Q ?? A;
            if (this.settings.capitalizeKeys) return B[0].toUpperCase() + B.slice(1);
            return B
        }
        writeKey(A) {
            if (A.endsWith(".")) A = A.slice(0, A.length - 1);
            this.buffer += `&${sD.extendedEncodeURIComponent(A)}=`
        }
        writeValue(A) {
            this.buffer += sD.extendedEncodeURIComponent(A)
        }
    }
    class fP1 extends sD.RpcProtocol {
        options;
        serializer;
        deserializer;
        mixin = new m7A;
        constructor(A) {
            super({
                defaultNamespace: A.defaultNamespace
            });
            this.options = A;
            let Q = {
                timestampFormat: {
                    useTrait: !0,
                    default: 5
                },
                httpBindings: !1,
                xmlNamespace: A.xmlNamespace,
                serviceNamespace: A.defaultNamespace,
                serializeEmptyLists: !0
            };
            this.serializer = new NqQ(Q), this.deserializer = new JiA(Q)
        }
        getShapeId() {
            return "aws.protocols#awsQuery"
        }
        setSerdeContext(A) {
            this.serializer.setSerdeContext(A), this.deserializer.setSerdeContext(A)
        }
        getPayloadCodec() {
            throw Error("AWSQuery protocol has no payload codec.")
        }
        async serializeRequest(A, Q, B) {
            let G = await super.serializeRequest(A, Q, B);
            if (!G.path.endsWith("/")) G.path += "/";
            if (Object.assign(G.headers, {
                    "content-type": "application/x-www-form-urlencoded"
                }), hG.deref(A.input) === "unit" || !G.body) G.body = "";
            let Z = A.name.split("#")[1] ?? A.name;
            if (G.body = `Action=${Z}&Version=${this.options.version}` + G.body, G.body.endsWith("&")) G.body = G.body.slice(-1);
            return G
        }
        async deserializeResponse(A, Q, B) {
            let G = this.deserializer,
                Z = hG.NormalizedSchema.of(A.output),
                Y = {};
            if (B.statusCode >= 300) {
                let K = await sD.collectBody(B.body, Q);
                if (K.byteLength > 0) Object.assign(Y, await G.read(15, K));
                await this.handleError(A, Q, B, Y, this.deserializeMetadata(B))
            }
            for (let K in B.headers) {
                let V = B.headers[K];
                delete B.headers[K], B.headers[K.toLowerCase()] = V
            }
            let J = A.name.split("#")[1] ?? A.name,
                X = Z.isStructSchema() && this.useNestedResult() ? J + "Result" : void 0,
                I = await sD.collectBody(B.body, Q);
            if (I.byteLength > 0) Object.assign(Y, await G.read(Z, I, X));
            return {
                $metadata: this.deserializeMetadata(B),
                ...Y
            }
        }
        useNestedResult() {
            return !0
        }
        async handleError(A, Q, B, G, Z) {
            let Y = this.loadQueryErrorCode(B, G) ?? "Unknown",
                J = this.loadQueryError(G),
                X = this.loadQueryErrorMessage(G);
            J.message = X, J.Error = {
                Type: J.Type,
                Code: J.Code,
                Message: X
            };
            let {
                errorSchema: I,
                errorMetadata: W
            } = await this.mixin.getErrorSchemaOrThrowBaseException(Y, this.options.defaultNamespace, B, J, Z, (F, E) => {
                try {
                    return F.getSchema(E)
                } catch (z) {
                    return F.find(($) => hG.NormalizedSchema.of($).getMergedTraits().awsQueryError?.[0] === E)
                }
            }), K = hG.NormalizedSchema.of(I), H = new(hG.TypeRegistry.for(I[1]).getErrorCtor(I) ?? Error)(X), D = {
                Error: J.Error
            };
            for (let [F, E] of K.structIterator()) {
                let z = E.getMergedTraits().xmlName ?? F,
                    $ = J[z] ?? G[z];
                D[F] = this.deserializer.readSchema(E, $)
            }
            throw this.mixin.decorateServiceException(Object.assign(H, W, {
                $fault: K.getMergedTraits().error,
                message: X
            }, D), G)
        }
        loadQueryErrorCode(A, Q) {
            let B = (Q.Errors?.[0]?.Error ?? Q.Errors?.Error ?? Q.Error)?.Code;
            if (B !== void 0) return B;
            if (A.statusCode == 404) return "NotFound"
        }
        loadQueryError(A) {
            return A.Errors?.[0]?.Error ?? A.Errors?.Error ?? A.Error
        }
        loadQueryErrorMessage(A) {
            let Q = this.loadQueryError(A);
            return Q?.message ?? Q?.Message ?? A.message ?? A.Message ?? "Unknown"
        }
        getDefaultContentType() {
            return "application/x-www-form-urlencoded"
        }
    }
    class LqQ extends fP1 {
        options;
        constructor(A) {
            super(A);
            this.options = A;
            let Q = {
                capitalizeKeys: !0,
                flattenLists: !0,
                serializeEmptyLists: !1
            };
            Object.assign(this.serializer.settings, Q)
        }
        useNestedResult() {
            return !1
        }
    }
    var OqQ = (A, Q) => CqQ(A, Q).then((B) => {
            if (B.length) {
                let G;
                try {
                    G = cO.parseXML(B)
                } catch (X) {
                    if (X && typeof X === "object") Object.defineProperty(X, "$responseBodyText", {
                        value: B
                    });
                    throw X
                }
                let Z = "#text",
                    Y = Object.keys(G)[0],
                    J = G[Y];
                if (J[Z]) J[Y] = J[Z], delete J[Z];
                return bh.getValueFromTextNode(J)
            }
            return {}
        }),
        _86 = async (A, Q) => {
            let B = await OqQ(A, Q);
            if (B.Error) B.Error.message = B.Error.message ?? B.Error.Message;
            return B
        }, MqQ = (A, Q) => {
            if (Q?.Error?.Code !== void 0) return Q.Error.Code;
            if (Q?.Code !== void 0) return Q.Code;
            if (A.statusCode == 404) return "NotFound"
        };
    class hP1 extends El {
        settings;
        stringBuffer;
        byteBuffer;
        buffer;
        constructor(A) {
            super();
            this.settings = A
        }
        write(A, Q) {
            let B = hG.NormalizedSchema.of(A);
            if (B.isStringSchema() && typeof Q === "string") this.stringBuffer = Q;
            else if (B.isBlobSchema()) this.byteBuffer = "byteLength" in Q ? Q : (this.serdeContext?.base64Decoder ?? WUA.fromBase64)(Q);
            else {
                this.buffer = this.writeStruct(B, Q, void 0);
                let G = B.getMergedTraits();
                if (G.httpPayload && !G.xmlName) this.buffer.withName(B.getName())
            }
        }
        flush() {
            if (this.byteBuffer !== void 0) {
                let Q = this.byteBuffer;
                return delete this.byteBuffer, Q
            }
            if (this.stringBuffer !== void 0) {
                let Q = this.stringBuffer;
                return delete this.stringBuffer, Q
            }
            let A = this.buffer;
            if (this.settings.xmlNamespace) {
                if (!A?.attributes?.xmlns) A.addAttribute("xmlns", this.settings.xmlNamespace)
            }
            return delete this.buffer, A.toString()
        }
        writeStruct(A, Q, B) {
            let G = A.getMergedTraits(),
                Z = A.isMemberSchema() && !G.httpPayload ? A.getMemberTraits().xmlName ?? A.getMemberName() : G.xmlName ?? A.getName();
            if (!Z || !A.isStructSchema()) throw Error(`@aws-sdk/core/protocols - xml serializer, cannot write struct with empty name or non-struct, schema=${A.getName(!0)}.`);
            let Y = cO.XmlNode.of(Z),
                [J, X] = this.getXmlnsAttribute(A, B);
            for (let [I, W] of A.structIterator()) {
                let K = Q[I];
                if (K != null || W.isIdempotencyToken()) {
                    if (W.getMergedTraits().xmlAttribute) {
                        Y.addAttribute(W.getMergedTraits().xmlName ?? I, this.writeSimple(W, K));
                        continue
                    }
                    if (W.isListSchema()) this.writeList(W, K, Y, X);
                    else if (W.isMapSchema()) this.writeMap(W, K, Y, X);
                    else if (W.isStructSchema()) Y.addChildNode(this.writeStruct(W, K, X));
                    else {
                        let V = cO.XmlNode.of(W.getMergedTraits().xmlName ?? W.getMemberName());
                        this.writeSimpleInto(W, K, V, X), Y.addChildNode(V)
                    }
                }
            }
            if (X) Y.addAttribute(J, X);
            return Y
        }
        writeList(A, Q, B, G) {
            if (!A.isMemberSchema()) throw Error(`@aws-sdk/core/protocols - xml serializer, cannot write non-member list: ${A.getName(!0)}`);
            let Z = A.getMergedTraits(),
                Y = A.getValueSchema(),
                J = Y.getMergedTraits(),
                X = !!J.sparse,
                I = !!Z.xmlFlattened,
                [W, K] = this.getXmlnsAttribute(A, G),
                V = (H, D) => {
                    if (Y.isListSchema()) this.writeList(Y, Array.isArray(D) ? D : [D], H, K);
                    else if (Y.isMapSchema()) this.writeMap(Y, D, H, K);
                    else if (Y.isStructSchema()) {
                        let F = this.writeStruct(Y, D, K);
                        H.addChildNode(F.withName(I ? Z.xmlName ?? A.getMemberName() : J.xmlName ?? "member"))
                    } else {
                        let F = cO.XmlNode.of(I ? Z.xmlName ?? A.getMemberName() : J.xmlName ?? "member");
                        this.writeSimpleInto(Y, D, F, K), H.addChildNode(F)
                    }
                };
            if (I) {
                for (let H of Q)
                    if (X || H != null) V(B, H)
            } else {
                let H = cO.XmlNode.of(Z.xmlName ?? A.getMemberName());
                if (K) H.addAttribute(W, K);
                for (let D of Q)
                    if (X || D != null) V(H, D);
                B.addChildNode(H)
            }
        }
        writeMap(A, Q, B, G, Z = !1) {
            if (!A.isMemberSchema()) throw Error(`@aws-sdk/core/protocols - xml serializer, cannot write non-member map: ${A.getName(!0)}`);
            let Y = A.getMergedTraits(),
                J = A.getKeySchema(),
                I = J.getMergedTraits().xmlName ?? "key",
                W = A.getValueSchema(),
                K = W.getMergedTraits(),
                V = K.xmlName ?? "value",
                H = !!K.sparse,
                D = !!Y.xmlFlattened,
                [F, E] = this.getXmlnsAttribute(A, G),
                z = ($, L, N) => {
                    let M = cO.XmlNode.of(I, L),
                        [R, j] = this.getXmlnsAttribute(J, E);
                    if (j) M.addAttribute(R, j);
                    $.addChildNode(M);
                    let P = cO.XmlNode.of(V);
                    if (W.isListSchema()) this.writeList(W, N, P, E);
                    else if (W.isMapSchema()) this.writeMap(W, N, P, E, !0);
                    else if (W.isStructSchema()) P = this.writeStruct(W, N, E);
                    else this.writeSimpleInto(W, N, P, E);
                    $.addChildNode(P)
                };
            if (D) {
                for (let [$, L] of Object.entries(Q))
                    if (H || L != null) {
                        let N = cO.XmlNode.of(Y.xmlName ?? A.getMemberName());
                        z(N, $, L), B.addChildNode(N)
                    }
            } else {
                let $;
                if (!Z) {
                    if ($ = cO.XmlNode.of(Y.xmlName ?? A.getMemberName()), E) $.addAttribute(F, E);
                    B.addChildNode($)
                }
                for (let [L, N] of Object.entries(Q))
                    if (H || N != null) {
                        let M = cO.XmlNode.of("entry");
                        z(M, L, N), (Z ? B : $).addChildNode(M)
                    }
            }
        }
        writeSimple(A, Q) {
            if (Q === null) throw Error("@aws-sdk/core/protocols - (XML serializer) cannot write null value.");
            let B = hG.NormalizedSchema.of(A),
                G = null;
            if (Q && typeof Q === "object")
                if (B.isBlobSchema()) G = (this.serdeContext?.base64Encoder ?? WUA.toBase64)(Q);
                else if (B.isTimestampSchema() && Q instanceof Date) switch (sD.determineTimestampFormat(B, this.settings)) {
                case 5:
                    G = Q.toISOString().replace(".000Z", "Z");
                    break;
                case 6:
                    G = bh.dateToUtcString(Q);
                    break;
                case 7:
                    G = String(Q.getTime() / 1000);
                    break;
                default:
                    console.warn("Missing timestamp format, using http date", Q), G = bh.dateToUtcString(Q);
                    break
            } else if (B.isBigDecimalSchema() && Q) {
                if (Q instanceof NH.NumericValue) return Q.string;
                return String(Q)
            } else if (B.isMapSchema() || B.isListSchema()) throw Error("@aws-sdk/core/protocols - xml serializer, cannot call _write() on List/Map schema, call writeList or writeMap() instead.");
            else throw Error(`@aws-sdk/core/protocols - xml serializer, unhandled schema type for object value and schema: ${B.getName(!0)}`);
            if (B.isBooleanSchema() || B.isNumericSchema() || B.isBigIntegerSchema() || B.isBigDecimalSchema()) G = String(Q);
            if (B.isStringSchema())
                if (Q === void 0 && B.isIdempotencyToken()) G = NH.generateIdempotencyToken();
                else G = String(Q);
            if (G === null) throw Error(`Unhandled schema-value pair ${B.getName(!0)}=${Q}`);
            return G
        }
        writeSimpleInto(A, Q, B, G) {
            let Z = this.writeSimple(A, Q),
                Y = hG.NormalizedSchema.of(A),
                J = new cO.XmlText(Z),
                [X, I] = this.getXmlnsAttribute(Y, G);
            if (I) B.addAttribute(X, I);
            B.addChildNode(J)
        }
        getXmlnsAttribute(A, Q) {
            let B = A.getMergedTraits(),
                [G, Z] = B.xmlNamespace ?? [];
            if (Z && Z !== Q) return [G ? `xmlns:${G}` : "xmlns", Z];
            return [void 0, void 0]
        }
    }
    class gP1 extends El {
        settings;
        constructor(A) {
            super();
            this.settings = A
        }
        createSerializer() {
            let A = new hP1(this.settings);
            return A.setSerdeContext(this.serdeContext), A
        }
        createDeserializer() {
            let A = new JiA(this.settings);
            return A.setSerdeContext(this.serdeContext), A
        }
    }
    class RqQ extends sD.HttpBindingProtocol {
        codec;
        serializer;
        deserializer;
        mixin = new m7A;
        constructor(A) {
            super(A);
            let Q = {
                timestampFormat: {
                    useTrait: !0,
                    default: 5
                },
                httpBindings: !0,
                xmlNamespace: A.xmlNamespace,
                serviceNamespace: A.defaultNamespace
            };
            this.codec = new gP1(Q), this.serializer = new sD.HttpInterceptingShapeSerializer(this.codec.createSerializer(), Q), this.deserializer = new sD.HttpInterceptingShapeDeserializer(this.codec.createDeserializer(), Q)
        }
        getPayloadCodec() {
            return this.codec
        }
        getShapeId() {
            return "aws.protocols#restXml"
        }
        async serializeRequest(A, Q, B) {
            let G = await super.serializeRequest(A, Q, B),
                Z = hG.NormalizedSchema.of(A.input);
            if (!G.headers["content-type"]) {
                let Y = this.mixin.resolveRestContentType(this.getDefaultContentType(), Z);
                if (Y) G.headers["content-type"] = Y
            }
            if (G.headers["content-type"] === this.getDefaultContentType()) {
                if (typeof G.body === "string") G.body = '<?xml version="1.0" encoding="UTF-8"?>' + G.body
            }
            return G
        }
        async deserializeResponse(A, Q, B) {
            return super.deserializeResponse(A, Q, B)
        }
        async handleError(A, Q, B, G, Z) {
            let Y = MqQ(B, G) ?? "Unknown",
                {
                    errorSchema: J,
                    errorMetadata: X
                } = await this.mixin.getErrorSchemaOrThrowBaseException(Y, this.options.defaultNamespace, B, G, Z),
                I = hG.NormalizedSchema.of(J),
                W = G.Error?.message ?? G.Error?.Message ?? G.message ?? G.Message ?? "Unknown",
                V = new(hG.TypeRegistry.for(J[1]).getErrorCtor(J) ?? Error)(W);
            await this.deserializeHttpMessage(J, Q, B, G);
            let H = {};
            for (let [D, F] of I.structIterator()) {
                let E = F.getMergedTraits().xmlName ?? D,
                    z = G.Error?.[E] ?? G[E];
                H[D] = this.codec.createDeserializer().readSchema(F, z)
            }
            throw this.mixin.decorateServiceException(Object.assign(V, X, {
                $fault: I.getMergedTraits().error,
                message: W
            }, H), G)
        }
        getDefaultContentType() {
            return "application/xml"
        }
    }
    j86.AwsEc2QueryProtocol = LqQ;
    j86.AwsJson1_0Protocol = UqQ;
    j86.AwsJson1_1Protocol = wqQ;
    j86.AwsJsonRpcProtocol = YiA;
    j86.AwsQueryProtocol = fP1;
    j86.AwsRestJsonProtocol = qqQ;
    j86.AwsRestXmlProtocol = RqQ;
    j86.AwsSmithyRpcV2CborProtocol = zqQ;
    j86.JsonCodec = ZiA;
    j86.JsonShapeDeserializer = kP1;
    j86.JsonShapeSerializer = bP1;
    j86.XmlCodec = gP1;
    j86.XmlShapeDeserializer = JiA;
    j86.XmlShapeSerializer = hP1;
    j86._toBool = N86;
    j86._toNum = L86;
    j86._toStr = q86;
    j86.awsExpectUnion = R86;
    j86.loadRestJsonErrorCode = vP1;
    j86.loadRestXmlErrorCode = MqQ;
    j86.parseJsonBody = yP1;
    j86.parseJsonErrorBody = M86;
    j86.parseXmlBody = OqQ;
    j86.parseXmlErrorBody = _86
});
