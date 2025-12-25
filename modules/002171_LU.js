var LU = U((Rc4) => {
    var zlA = mR1(),
        mO = vJ(),
        uO = NU(),
        f$A = L$A(),
        ClA = J_1(),
        X_1 = kG(),
        ZAA = async (A = new Uint8Array, Q) => {
            if (A instanceof Uint8Array) return zlA.Uint8ArrayBlobAdapter.mutate(A);
            if (!A) return zlA.Uint8ArrayBlobAdapter.mutate(new Uint8Array);
            let B = Q.streamCollector(A);
            return zlA.Uint8ArrayBlobAdapter.mutate(await B)
        };

    function h$A(A) {
        return encodeURIComponent(A).replace(/[!'()*]/g, function(Q) {
            return "%" + Q.charCodeAt(0).toString(16).toUpperCase()
        })
    }
    class w7A {
        serdeContext;
        setSerdeContext(A) {
            this.serdeContext = A
        }
    }
    class $lA extends w7A {
        options;
        constructor(A) {
            super();
            this.options = A
        }
        getRequestType() {
            return f$A.HttpRequest
        }
        getResponseType() {
            return f$A.HttpResponse
        }
        setSerdeContext(A) {
            if (this.serdeContext = A, this.serializer.setSerdeContext(A), this.deserializer.setSerdeContext(A), this.getPayloadCodec()) this.getPayloadCodec().setSerdeContext(A)
        }
        updateServiceEndpoint(A, Q) {
            if ("url" in Q) {
                if (A.protocol = Q.url.protocol, A.hostname = Q.url.hostname, A.port = Q.url.port ? Number(Q.url.port) : void 0, A.path = Q.url.pathname, A.fragment = Q.url.hash || void 0, A.username = Q.url.username || void 0, A.password = Q.url.password || void 0, !A.query) A.query = {};
                for (let [B, G] of Q.url.searchParams.entries()) A.query[B] = G;
                return A
            } else return A.protocol = Q.protocol, A.hostname = Q.hostname, A.port = Q.port ? Number(Q.port) : void 0, A.path = Q.path, A.query = {
                ...Q.query
            }, A
        }
        setHostPrefix(A, Q, B) {
            let G = mO.NormalizedSchema.of(Q.input),
                Z = mO.translateTraits(Q.traits ?? {});
            if (Z.endpoint) {
                let Y = Z.endpoint?.[0];
                if (typeof Y === "string") {
                    let J = [...G.structIterator()].filter(([, X]) => X.getMergedTraits().hostLabel);
                    for (let [X] of J) {
                        let I = B[X];
                        if (typeof I !== "string") throw Error(`@smithy/core/schema - ${X} in input must be a string as hostLabel.`);
                        Y = Y.replace(`{${X}}`, I)
                    }
                    A.hostname = Y + A.hostname
                }
            }
        }
        deserializeMetadata(A) {
            return {
                httpStatusCode: A.statusCode,
                requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
                extendedRequestId: A.headers["x-amz-id-2"],
                cfId: A.headers["x-amz-cf-id"]
            }
        }
        async serializeEventStream({
            eventStream: A,
            requestSchema: Q,
            initialRequest: B
        }) {
            return (await this.loadEventStreamCapability()).serializeEventStream({
                eventStream: A,
                requestSchema: Q,
                initialRequest: B
            })
        }
        async deserializeEventStream({
            response: A,
            responseSchema: Q,
            initialResponseContainer: B
        }) {
            return (await this.loadEventStreamCapability()).deserializeEventStream({
                response: A,
                responseSchema: Q,
                initialResponseContainer: B
            })
        }
        async loadEventStreamCapability() {
            let {
                EventStreamSerde: A
            } = await Promise.resolve().then(() => l(aFQ()));
            return new A({
                marshaller: this.getEventStreamMarshaller(),
                serializer: this.serializer,
                deserializer: this.deserializer,
                serdeContext: this.serdeContext,
                defaultContentType: this.getDefaultContentType()
            })
        }
        getDefaultContentType() {
            throw Error(`@smithy/core/protocols - ${this.constructor.name} getDefaultContentType() implementation missing.`)
        }
        async deserializeHttpMessage(A, Q, B, G, Z) {
            return []
        }
        getEventStreamMarshaller() {
            let A = this.serdeContext;
            if (!A.eventStreamMarshaller) throw Error("@smithy/core - HttpProtocol: eventStreamMarshaller missing in serdeContext.");
            return A.eventStreamMarshaller
        }
    }
    class oFQ extends $lA {
        async serializeRequest(A, Q, B) {
            let G = {
                    ...Q ?? {}
                },
                Z = this.serializer,
                Y = {},
                J = {},
                X = await B.endpoint(),
                I = mO.NormalizedSchema.of(A?.input),
                W = I.getSchema(),
                K = !1,
                V, H = new f$A.HttpRequest({
                    protocol: "",
                    hostname: "",
                    port: void 0,
                    path: "",
                    fragment: void 0,
                    query: Y,
                    headers: J,
                    body: void 0
                });
            if (X) {
                this.updateServiceEndpoint(H, X), this.setHostPrefix(H, A, G);
                let D = mO.translateTraits(A.traits);
                if (D.http) {
                    H.method = D.http[0];
                    let [F, E] = D.http[1].split("?");
                    if (H.path == "/") H.path = F;
                    else H.path += F;
                    let z = new URLSearchParams(E ?? "");
                    Object.assign(Y, Object.fromEntries(z))
                }
            }
            for (let [D, F] of I.structIterator()) {
                let E = F.getMergedTraits() ?? {},
                    z = G[D];
                if (z == null && !F.isIdempotencyToken()) continue;
                if (E.httpPayload) {
                    if (F.isStreaming())
                        if (F.isStructSchema()) {
                            if (G[D]) V = await this.serializeEventStream({
                                eventStream: G[D],
                                requestSchema: I
                            })
                        } else V = z;
                    else Z.write(F, z), V = Z.flush();
                    delete G[D]
                } else if (E.httpLabel) {
                    Z.write(F, z);
                    let $ = Z.flush();
                    if (H.path.includes(`{${D}+}`)) H.path = H.path.replace(`{${D}+}`, $.split("/").map(h$A).join("/"));
                    else if (H.path.includes(`{${D}}`)) H.path = H.path.replace(`{${D}}`, h$A($));
                    delete G[D]
                } else if (E.httpHeader) Z.write(F, z), J[E.httpHeader.toLowerCase()] = String(Z.flush()), delete G[D];
                else if (typeof E.httpPrefixHeaders === "string") {
                    for (let [$, L] of Object.entries(z)) {
                        let N = E.httpPrefixHeaders + $;
                        Z.write([F.getValueSchema(), {
                            httpHeader: N
                        }], L), J[N.toLowerCase()] = Z.flush()
                    }
                    delete G[D]
                } else if (E.httpQuery || E.httpQueryParams) this.serializeQuery(F, z, Y), delete G[D];
                else K = !0
            }
            if (K && G) Z.write(W, G), V = Z.flush();
            return H.headers = J, H.query = Y, H.body = V, H
        }
        serializeQuery(A, Q, B) {
            let G = this.serializer,
                Z = A.getMergedTraits();
            if (Z.httpQueryParams) {
                for (let [Y, J] of Object.entries(Q))
                    if (!(Y in B)) {
                        let X = A.getValueSchema();
                        Object.assign(X.getMergedTraits(), {
                            ...Z,
                            httpQuery: Y,
                            httpQueryParams: void 0
                        }), this.serializeQuery(X, J, B)
                    } return
            }
            if (A.isListSchema()) {
                let Y = !!A.getMergedTraits().sparse,
                    J = [];
                for (let X of Q) {
                    G.write([A.getValueSchema(), Z], X);
                    let I = G.flush();
                    if (Y || I !== void 0) J.push(I)
                }
                B[Z.httpQuery] = J
            } else G.write([A, Z], Q), B[Z.httpQuery] = G.flush()
        }
        async deserializeResponse(A, Q, B) {
            let G = this.deserializer,
                Z = mO.NormalizedSchema.of(A.output),
                Y = {};
            if (B.statusCode >= 300) {
                let X = await ZAA(B.body, Q);
                if (X.byteLength > 0) Object.assign(Y, await G.read(15, X));
                throw await this.handleError(A, Q, B, Y, this.deserializeMetadata(B)), Error("@smithy/core/protocols - HTTP Protocol error handler failed to throw.")
            }
            for (let X in B.headers) {
                let I = B.headers[X];
                delete B.headers[X], B.headers[X.toLowerCase()] = I
            }
            let J = await this.deserializeHttpMessage(Z, Q, B, Y);
            if (J.length) {
                let X = await ZAA(B.body, Q);
                if (X.byteLength > 0) {
                    let I = await G.read(Z, X);
                    for (let W of J) Y[W] = I[W]
                }
            } else if (J.discardResponseBody) await ZAA(B.body, Q);
            return Y.$metadata = this.deserializeMetadata(B), Y
        }
        async deserializeHttpMessage(A, Q, B, G, Z) {
            let Y;
            if (G instanceof Set) Y = Z;
            else Y = G;
            let J = !0,
                X = this.deserializer,
                I = mO.NormalizedSchema.of(A),
                W = [];
            for (let [K, V] of I.structIterator()) {
                let H = V.getMemberTraits();
                if (H.httpPayload) {
                    if (J = !1, V.isStreaming())
                        if (V.isStructSchema()) Y[K] = await this.deserializeEventStream({
                            response: B,
                            responseSchema: I
                        });
                        else Y[K] = zlA.sdkStreamMixin(B.body);
                    else if (B.body) {
                        let F = await ZAA(B.body, Q);
                        if (F.byteLength > 0) Y[K] = await X.read(V, F)
                    }
                } else if (H.httpHeader) {
                    let D = String(H.httpHeader).toLowerCase(),
                        F = B.headers[D];
                    if (F != null)
                        if (V.isListSchema()) {
                            let E = V.getValueSchema();
                            E.getMergedTraits().httpHeader = D;
                            let z;
                            if (E.isTimestampSchema() && E.getSchema() === 4) z = uO.splitEvery(F, ",", 2);
                            else z = uO.splitHeader(F);
                            let $ = [];
                            for (let L of z) $.push(await X.read(E, L.trim()));
                            Y[K] = $
                        } else Y[K] = await X.read(V, F)
                } else if (H.httpPrefixHeaders !== void 0) {
                    Y[K] = {};
                    for (let [D, F] of Object.entries(B.headers))
                        if (D.startsWith(H.httpPrefixHeaders)) {
                            let E = V.getValueSchema();
                            E.getMergedTraits().httpHeader = D, Y[K][D.slice(H.httpPrefixHeaders.length)] = await X.read(E, F)
                        }
                } else if (H.httpResponseCode) Y[K] = B.statusCode;
                else W.push(K)
            }
            return W.discardResponseBody = J, W
        }
    }
    class rFQ extends $lA {
        async serializeRequest(A, Q, B) {
            let G = this.serializer,
                Z = {},
                Y = {},
                J = await B.endpoint(),
                X = mO.NormalizedSchema.of(A?.input),
                I = X.getSchema(),
                W, K = new f$A.HttpRequest({
                    protocol: "",
                    hostname: "",
                    port: void 0,
                    path: "/",
                    fragment: void 0,
                    query: Z,
                    headers: Y,
                    body: void 0
                });
            if (J) this.updateServiceEndpoint(K, J), this.setHostPrefix(K, A, Q);
            let V = {
                ...Q
            };
            if (Q) {
                let H = X.getEventStreamMember();
                if (H) {
                    if (V[H]) {
                        let D = {};
                        for (let [F, E] of X.structIterator())
                            if (F !== H && V[F]) G.write(E, V[F]), D[F] = G.flush();
                        W = await this.serializeEventStream({
                            eventStream: V[H],
                            requestSchema: X,
                            initialRequest: D
                        })
                    }
                } else G.write(I, V), W = G.flush()
            }
            return K.headers = Y, K.query = Z, K.body = W, K.method = "POST", K
        }
        async deserializeResponse(A, Q, B) {
            let G = this.deserializer,
                Z = mO.NormalizedSchema.of(A.output),
                Y = {};
            if (B.statusCode >= 300) {
                let X = await ZAA(B.body, Q);
                if (X.byteLength > 0) Object.assign(Y, await G.read(15, X));
                throw await this.handleError(A, Q, B, Y, this.deserializeMetadata(B)), Error("@smithy/core/protocols - RPC Protocol error handler failed to throw.")
            }
            for (let X in B.headers) {
                let I = B.headers[X];
                delete B.headers[X], B.headers[X.toLowerCase()] = I
            }
            let J = Z.getEventStreamMember();
            if (J) Y[J] = await this.deserializeEventStream({
                response: B,
                responseSchema: Z,
                initialResponseContainer: Y
            });
            else {
                let X = await ZAA(B.body, Q);
                if (X.byteLength > 0) Object.assign(Y, await G.read(Z, X))
            }
            return Y.$metadata = this.deserializeMetadata(B), Y
        }
    }
    var sFQ = (A, Q, B, G, Z, Y) => {
        if (Q != null && Q[B] !== void 0) {
            let J = G();
            if (J.length <= 0) throw Error("Empty value provided for input HTTP label: " + B + ".");
            A = A.replace(Z, Y ? J.split("/").map((X) => h$A(X)).join("/") : h$A(J))
        } else throw Error("No value provided for input HTTP label: " + B + ".");
        return A
    };

    function Mc4(A, Q) {
        return new I_1(A, Q)
    }
    class I_1 {
        input;
        context;
        query = {};
        method = "";
        headers = {};
        path = "";
        body = null;
        hostname = "";
        resolvePathStack = [];
        constructor(A, Q) {
            this.input = A, this.context = Q
        }
        async build() {
            let {
                hostname: A,
                protocol: Q = "https",
                port: B,
                path: G
            } = await this.context.endpoint();
            this.path = G;
            for (let Z of this.resolvePathStack) Z(this.path);
            return new f$A.HttpRequest({
                protocol: Q,
                hostname: this.hostname || A,
                port: B,
                method: this.method,
                path: this.path,
                query: this.query,
                body: this.body,
                headers: this.headers
            })
        }
        hn(A) {
            return this.hostname = A, this
        }
        bp(A) {
            return this.resolvePathStack.push((Q) => {
                this.path = `${Q?.endsWith("/")?Q.slice(0,-1):Q||""}` + A
            }), this
        }
        p(A, Q, B, G) {
            return this.resolvePathStack.push((Z) => {
                this.path = sFQ(Z, this.input, A, Q, B, G)
            }), this
        }
        h(A) {
            return this.headers = A, this
        }
        q(A) {
            return this.query = A, this
        }
        b(A) {
            return this.body = A, this
        }
        m(A) {
            return this.method = A, this
        }
    }

    function W_1(A, Q) {
        if (Q.timestampFormat.useTrait) {
            if (A.isTimestampSchema() && (A.getSchema() === 5 || A.getSchema() === 6 || A.getSchema() === 7)) return A.getSchema()
        }
        let {
            httpLabel: B,
            httpPrefixHeaders: G,
            httpHeader: Z,
            httpQuery: Y
        } = A.getMergedTraits();
        return (Q.httpBindings ? typeof G === "string" || Boolean(Z) ? 6 : Boolean(Y) || Boolean(B) ? 5 : void 0 : void 0) ?? Q.timestampFormat.default
    }
    class K_1 extends w7A {
        settings;
        constructor(A) {
            super();
            this.settings = A
        }
        read(A, Q) {
            let B = mO.NormalizedSchema.of(A);
            if (B.isListSchema()) return uO.splitHeader(Q).map((G) => this.read(B.getValueSchema(), G));
            if (B.isBlobSchema()) return (this.serdeContext?.base64Decoder ?? ClA.fromBase64)(Q);
            if (B.isTimestampSchema()) switch (W_1(B, this.settings)) {
                case 5:
                    return uO._parseRfc3339DateTimeWithOffset(Q);
                case 6:
                    return uO._parseRfc7231DateTime(Q);
                case 7:
                    return uO._parseEpochTimestamp(Q);
                default:
                    return console.warn("Missing timestamp format, parsing value with Date constructor:", Q), new Date(Q)
            }
            if (B.isStringSchema()) {
                let G = B.getMergedTraits().mediaType,
                    Z = Q;
                if (G) {
                    if (B.getMergedTraits().httpHeader) Z = this.base64ToUtf8(Z);
                    if (G === "application/json" || G.endsWith("+json")) Z = uO.LazyJsonString.from(Z);
                    return Z
                }
            }
            if (B.isNumericSchema()) return Number(Q);
            if (B.isBigIntegerSchema()) return BigInt(Q);
            if (B.isBigDecimalSchema()) return new uO.NumericValue(Q, "bigDecimal");
            if (B.isBooleanSchema()) return String(Q).toLowerCase() === "true";
            return Q
        }
        base64ToUtf8(A) {
            return (this.serdeContext?.utf8Encoder ?? X_1.toUtf8)((this.serdeContext?.base64Decoder ?? ClA.fromBase64)(A))
        }
    }
    class tFQ extends w7A {
        codecDeserializer;
        stringDeserializer;
        constructor(A, Q) {
            super();
            this.codecDeserializer = A, this.stringDeserializer = new K_1(Q)
        }
        setSerdeContext(A) {
            this.stringDeserializer.setSerdeContext(A), this.codecDeserializer.setSerdeContext(A), this.serdeContext = A
        }
        read(A, Q) {
            let B = mO.NormalizedSchema.of(A),
                G = B.getMergedTraits(),
                Z = this.serdeContext?.utf8Encoder ?? X_1.toUtf8;
            if (G.httpHeader || G.httpResponseCode) return this.stringDeserializer.read(B, Z(Q));
            if (G.httpPayload) {
                if (B.isBlobSchema()) {
                    let Y = this.serdeContext?.utf8Decoder ?? X_1.fromUtf8;
                    if (typeof Q === "string") return Y(Q);
                    return Q
                } else if (B.isStringSchema()) {
                    if ("byteLength" in Q) return Z(Q);
                    return Q
                }
            }
            return this.codecDeserializer.read(B, Q)
        }
    }
    class V_1 extends w7A {
        settings;
        stringBuffer = "";
        constructor(A) {
            super();
            this.settings = A
        }
        write(A, Q) {
            let B = mO.NormalizedSchema.of(A);
            switch (typeof Q) {
                case "object":
                    if (Q === null) {
                        this.stringBuffer = "null";
                        return
                    }
                    if (B.isTimestampSchema()) {
                        if (!(Q instanceof Date)) throw Error(`@smithy/core/protocols - received non-Date value ${Q} when schema expected Date in ${B.getName(!0)}`);
                        switch (W_1(B, this.settings)) {
                            case 5:
                                this.stringBuffer = Q.toISOString().replace(".000Z", "Z");
                                break;
                            case 6:
                                this.stringBuffer = uO.dateToUtcString(Q);
                                break;
                            case 7:
                                this.stringBuffer = String(Q.getTime() / 1000);
                                break;
                            default:
                                console.warn("Missing timestamp format, using epoch seconds", Q), this.stringBuffer = String(Q.getTime() / 1000)
                        }
                        return
                    }
                    if (B.isBlobSchema() && "byteLength" in Q) {
                        this.stringBuffer = (this.serdeContext?.base64Encoder ?? ClA.toBase64)(Q);
                        return
                    }
                    if (B.isListSchema() && Array.isArray(Q)) {
                        let Y = "";
                        for (let J of Q) {
                            this.write([B.getValueSchema(), B.getMergedTraits()], J);
                            let X = this.flush(),
                                I = B.getValueSchema().isTimestampSchema() ? X : uO.quoteHeader(X);
                            if (Y !== "") Y += ", ";
                            Y += I
                        }
                        this.stringBuffer = Y;
                        return
                    }
                    this.stringBuffer = JSON.stringify(Q, null, 2);
                    break;
                case "string":
                    let G = B.getMergedTraits().mediaType,
                        Z = Q;
                    if (G) {
                        if (G === "application/json" || G.endsWith("+json")) Z = uO.LazyJsonString.from(Z);
                        if (B.getMergedTraits().httpHeader) {
                            this.stringBuffer = (this.serdeContext?.base64Encoder ?? ClA.toBase64)(Z.toString());
                            return
                        }
                    }
                    this.stringBuffer = Q;
                    break;
                default:
                    if (B.isIdempotencyToken()) this.stringBuffer = uO.generateIdempotencyToken();
                    else this.stringBuffer = String(Q)
            }
        }
        flush() {
            let A = this.stringBuffer;
            return this.stringBuffer = "", A
        }
    }
    class eFQ {
        codecSerializer;
        stringSerializer;
        buffer;
        constructor(A, Q, B = new V_1(Q)) {
            this.codecSerializer = A, this.stringSerializer = B
        }
        setSerdeContext(A) {
            this.codecSerializer.setSerdeContext(A), this.stringSerializer.setSerdeContext(A)
        }
        write(A, Q) {
            let B = mO.NormalizedSchema.of(A),
                G = B.getMergedTraits();
            if (G.httpHeader || G.httpLabel || G.httpQuery) {
                this.stringSerializer.write(B, Q), this.buffer = this.stringSerializer.flush();
                return
            }
            return this.codecSerializer.write(B, Q)
        }
        flush() {
            if (this.buffer !== void 0) {
                let A = this.buffer;
                return this.buffer = void 0, A
            }
            return this.codecSerializer.flush()
        }
    }
    Rc4.FromStringShapeDeserializer = K_1;
    Rc4.HttpBindingProtocol = oFQ;
    Rc4.HttpInterceptingShapeDeserializer = tFQ;
    Rc4.HttpInterceptingShapeSerializer = eFQ;
    Rc4.HttpProtocol = $lA;
    Rc4.RequestBuilder = I_1;
    Rc4.RpcProtocol = rFQ;
    Rc4.SerdeContext = w7A;
    Rc4.ToStringShapeSerializer = V_1;
    Rc4.collectBody = ZAA;
    Rc4.determineTimestampFormat = W_1;
    Rc4.extendedEncodeURIComponent = h$A;
    Rc4.requestBuilder = Mc4;
    Rc4.resolvedPath = sFQ
});
