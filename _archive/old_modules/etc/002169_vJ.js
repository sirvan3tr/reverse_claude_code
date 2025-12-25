var vJ = U((tm4) => {
    var um4 = L$A(),
        lDQ = TE(),
        YlA = (A) => {
            if (typeof A === "function") return A();
            return A
        },
        cR1 = (A, Q, B, G, Z) => ({
            name: Q,
            namespace: A,
            traits: B,
            input: G,
            output: Z
        }),
        mm4 = (A) => (Q, B) => async (G) => {
            let {
                response: Z
            } = await Q(G), {
                operationSchema: Y
            } = lDQ.getSmithyContext(B), [, J, X, I, W, K] = Y ?? [];
            try {
                let V = await A.protocol.deserializeResponse(cR1(J, X, I, W, K), {
                    ...A,
                    ...B
                }, Z);
                return {
                    response: Z,
                    output: V
                }
            } catch (V) {
                if (Object.defineProperty(V, "$response", {
                        value: Z,
                        enumerable: !1,
                        writable: !1,
                        configurable: !1
                    }), !("$metadata" in V)) {
                    try {
                        V.message += `
  Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.`
                    } catch (D) {
                        if (!B.logger || B.logger?.constructor?.name === "NoOpLogger") console.warn("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.");
                        else B.logger?.warn?.("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.")
                    }
                    if (typeof V.$responseBodyText < "u") {
                        if (V.$response) V.$response.body = V.$responseBodyText
                    }
                    try {
                        if (um4.HttpResponse.isInstance(Z)) {
                            let {
                                headers: D = {}
                            } = Z, F = Object.entries(D);
                            V.$metadata = {
                                httpStatusCode: Z.statusCode,
                                requestId: dR1(/^x-[\w-]+-request-?id$/, F),
                                extendedRequestId: dR1(/^x-[\w-]+-id-2$/, F),
                                cfId: dR1(/^x-[\w-]+-cf-id$/, F)
                            }
                        }
                    } catch (D) {}
                }
                throw V
            }
        }, dR1 = (A, Q) => {
            return (Q.find(([B]) => {
                return B.match(A)
            }) || [void 0, void 0])[1]
        }, dm4 = (A) => (Q, B) => async (G) => {
            let {
                operationSchema: Z
            } = lDQ.getSmithyContext(B), [, Y, J, X, I, W] = Z ?? [], K = B.endpointV2?.url && A.urlParser ? async () => A.urlParser(B.endpointV2.url): A.endpoint, V = await A.protocol.serializeRequest(cR1(Y, J, X, I, W), G.input, {
                ...A,
                ...B,
                endpoint: K
            });
            return Q({
                ...G,
                request: V
            })
        }, iDQ = {
            name: "deserializerMiddleware",
            step: "deserialize",
            tags: ["DESERIALIZER"],
            override: !0
        }, nDQ = {
            name: "serializerMiddleware",
            step: "serialize",
            tags: ["SERIALIZER"],
            override: !0
        };

    function pm4(A) {
        return {
            applyToStack: (Q) => {
                Q.add(dm4(A), nDQ), Q.add(mm4(A), iDQ), A.protocol.setSerdeContext(A)
            }
        }
    }
    class qU {
        name;
        namespace;
        traits;
        static assign(A, Q) {
            return Object.assign(A, Q)
        }
        static[Symbol.hasInstance](A) {
            let Q = this.prototype.isPrototypeOf(A);
            if (!Q && typeof A === "object" && A !== null) return A.symbol === this.symbol;
            return Q
        }
        getName() {
            return this.namespace + "#" + this.name
        }
    }
    class JlA extends qU {
        static symbol = Symbol.for("@smithy/lis");
        name;
        traits;
        valueSchema;
        symbol = JlA.symbol
    }
    var cm4 = (A, Q, B, G) => qU.assign(new JlA, {
        name: Q,
        namespace: A,
        traits: B,
        valueSchema: G
    });
    class XlA extends qU {
        static symbol = Symbol.for("@smithy/map");
        name;
        traits;
        keySchema;
        valueSchema;
        symbol = XlA.symbol
    }
    var lm4 = (A, Q, B, G, Z) => qU.assign(new XlA, {
        name: Q,
        namespace: A,
        traits: B,
        keySchema: G,
        valueSchema: Z
    });
    class IlA extends qU {
        static symbol = Symbol.for("@smithy/ope");
        name;
        traits;
        input;
        output;
        symbol = IlA.symbol
    }
    var im4 = (A, Q, B, G, Z) => qU.assign(new IlA, {
        name: Q,
        namespace: A,
        traits: B,
        input: G,
        output: Z
    });
    class P$A extends qU {
        static symbol = Symbol.for("@smithy/str");
        name;
        traits;
        memberNames;
        memberList;
        symbol = P$A.symbol
    }
    var nm4 = (A, Q, B, G, Z) => qU.assign(new P$A, {
        name: Q,
        namespace: A,
        traits: B,
        memberNames: G,
        memberList: Z
    });
    class WlA extends P$A {
        static symbol = Symbol.for("@smithy/err");
        ctor;
        symbol = WlA.symbol
    }
    var am4 = (A, Q, B, G, Z, Y) => qU.assign(new WlA, {
        name: Q,
        namespace: A,
        traits: B,
        memberNames: G,
        memberList: Z,
        ctor: null
    });

    function T$A(A) {
        if (typeof A === "object") return A;
        A = A | 0;
        let Q = {},
            B = 0;
        for (let G of ["httpLabel", "idempotent", "idempotencyToken", "sensitive", "httpPayload", "httpResponseCode", "httpQueryParams"])
            if ((A >> B++ & 1) === 1) Q[G] = 1;
        return Q
    }
    class Mh {
        ref;
        memberName;
        static symbol = Symbol.for("@smithy/nor");
        symbol = Mh.symbol;
        name;
        schema;
        _isMemberSchema;
        traits;
        memberTraits;
        normalizedTraits;
        constructor(A, Q) {
            this.ref = A, this.memberName = Q;
            let B = [],
                G = A,
                Z = A;
            this._isMemberSchema = !1;
            while (pR1(G)) B.push(G[1]), G = G[0], Z = YlA(G), this._isMemberSchema = !0;
            if (B.length > 0) {
                this.memberTraits = {};
                for (let Y = B.length - 1; Y >= 0; --Y) {
                    let J = B[Y];
                    Object.assign(this.memberTraits, T$A(J))
                }
            } else this.memberTraits = 0;
            if (Z instanceof Mh) {
                let Y = this.memberTraits;
                Object.assign(this, Z), this.memberTraits = Object.assign({}, Y, Z.getMemberTraits(), this.getMemberTraits()), this.normalizedTraits = void 0, this.memberName = Q ?? Z.memberName;
                return
            }
            if (this.schema = YlA(Z), aDQ(this.schema)) this.name = `${this.schema[1]}#${this.schema[2]}`, this.traits = this.schema[3];
            else this.name = this.memberName ?? String(Z), this.traits = 0;
            if (this._isMemberSchema && !Q) throw Error(`@smithy/core/schema - NormalizedSchema member init ${this.getName(!0)} missing member name.`)
        }
        static[Symbol.hasInstance](A) {
            let Q = this.prototype.isPrototypeOf(A);
            if (!Q && typeof A === "object" && A !== null) return A.symbol === this.symbol;
            return Q
        }
        static of (A) {
            let Q = YlA(A);
            if (Q instanceof Mh) return Q;
            if (pR1(Q)) {
                let [B, G] = Q;
                if (B instanceof Mh) return Object.assign(B.getMergedTraits(), T$A(G)), B;
                throw Error(`@smithy/core/schema - may not init unwrapped member schema=${JSON.stringify(A,null,2)}.`)
            }
            return new Mh(Q)
        }
        getSchema() {
            let A = this.schema;
            if (A[0] === 0) return A[4];
            return A
        }
        getName(A = !1) {
            let {
                name: Q
            } = this;
            return !A && Q && Q.includes("#") ? Q.split("#")[1] : Q || void 0
        }
        getMemberName() {
            return this.memberName
        }
        isMemberSchema() {
            return this._isMemberSchema
        }
        isListSchema() {
            let A = this.getSchema();
            return typeof A === "number" ? A >= 64 && A < 128 : A[0] === 1
        }
        isMapSchema() {
            let A = this.getSchema();
            return typeof A === "number" ? A >= 128 && A <= 255 : A[0] === 2
        }
        isStructSchema() {
            let A = this.getSchema();
            return A[0] === 3 || A[0] === -3
        }
        isBlobSchema() {
            let A = this.getSchema();
            return A === 21 || A === 42
        }
        isTimestampSchema() {
            let A = this.getSchema();
            return typeof A === "number" && A >= 4 && A <= 7
        }
        isUnitSchema() {
            return this.getSchema() === "unit"
        }
        isDocumentSchema() {
            return this.getSchema() === 15
        }
        isStringSchema() {
            return this.getSchema() === 0
        }
        isBooleanSchema() {
            return this.getSchema() === 2
        }
        isNumericSchema() {
            return this.getSchema() === 1
        }
        isBigIntegerSchema() {
            return this.getSchema() === 17
        }
        isBigDecimalSchema() {
            return this.getSchema() === 19
        }
        isStreaming() {
            let {
                streaming: A
            } = this.getMergedTraits();
            return !!A || this.getSchema() === 42
        }
        isIdempotencyToken() {
            let A = (Z) => (Z & 4) === 4 || !!Z?.idempotencyToken,
                {
                    normalizedTraits: Q,
                    traits: B,
                    memberTraits: G
                } = this;
            return A(Q) || A(B) || A(G)
        }
        getMergedTraits() {
            return this.normalizedTraits ?? (this.normalizedTraits = {
                ...this.getOwnTraits(),
                ...this.getMemberTraits()
            })
        }
        getMemberTraits() {
            return T$A(this.memberTraits)
        }
        getOwnTraits() {
            return T$A(this.traits)
        }
        getKeySchema() {
            let [A, Q] = [this.isDocumentSchema(), this.isMapSchema()];
            if (!A && !Q) throw Error(`@smithy/core/schema - cannot get key for non-map: ${this.getName(!0)}`);
            let B = this.getSchema(),
                G = A ? 15 : B[4] ?? 0;
            return j$A([G, 0], "key")
        }
        getValueSchema() {
            let A = this.getSchema(),
                [Q, B, G] = [this.isDocumentSchema(), this.isMapSchema(), this.isListSchema()],
                Z = typeof A === "number" ? 63 & A : A && typeof A === "object" && (B || G) ? A[3 + A[0]] : Q ? 15 : void 0;
            if (Z != null) return j$A([Z, 0], B ? "value" : "member");
            throw Error(`@smithy/core/schema - ${this.getName(!0)} has no value member.`)
        }
        getMemberSchema(A) {
            let Q = this.getSchema();
            if (this.isStructSchema() && Q[4].includes(A)) {
                let B = Q[4].indexOf(A),
                    G = Q[5][B];
                return j$A(pR1(G) ? G : [G, 0], A)
            }
            if (this.isDocumentSchema()) return j$A([15, 0], A);
            throw Error(`@smithy/core/schema - ${this.getName(!0)} has no no member=${A}.`)
        }
        getMemberSchemas() {
            let A = {};
            try {
                for (let [Q, B] of this.structIterator()) A[Q] = B
            } catch (Q) {}
            return A
        }
        getEventStreamMember() {
            if (this.isStructSchema()) {
                for (let [A, Q] of this.structIterator())
                    if (Q.isStreaming() && Q.isStructSchema()) return A
            }
            return ""
        }* structIterator() {
            if (this.isUnitSchema()) return;
            if (!this.isStructSchema()) throw Error("@smithy/core/schema - cannot iterate non-struct schema.");
            let A = this.getSchema();
            for (let Q = 0; Q < A[4].length; ++Q) yield [A[4][Q], j$A([A[5][Q], 0], A[4][Q])]
        }
    }

    function j$A(A, Q) {
        if (A instanceof Mh) return Object.assign(A, {
            memberName: Q,
            _isMemberSchema: !0
        });
        return new Mh(A, Q)
    }
    var pR1 = (A) => Array.isArray(A) && A.length === 2,
        aDQ = (A) => Array.isArray(A) && A.length >= 5;
    class S$A extends qU {
        static symbol = Symbol.for("@smithy/sim");
        name;
        schemaRef;
        traits;
        symbol = S$A.symbol
    }
    var om4 = (A, Q, B, G) => qU.assign(new S$A, {
            name: Q,
            namespace: A,
            traits: G,
            schemaRef: B
        }),
        rm4 = (A, Q, B, G) => qU.assign(new S$A, {
            name: Q,
            namespace: A,
            traits: B,
            schemaRef: G
        }),
        sm4 = {
            BLOB: 21,
            STREAMING_BLOB: 42,
            BOOLEAN: 2,
            STRING: 0,
            NUMERIC: 1,
            BIG_INTEGER: 17,
            BIG_DECIMAL: 19,
            DOCUMENT: 15,
            TIMESTAMP_DEFAULT: 4,
            TIMESTAMP_DATE_TIME: 5,
            TIMESTAMP_HTTP_DATE: 6,
            TIMESTAMP_EPOCH_SECONDS: 7,
            LIST_MODIFIER: 64,
            MAP_MODIFIER: 128
        };
    class Oh {
        namespace;
        schemas;
        exceptions;
        static registries = new Map;
        constructor(A, Q = new Map, B = new Map) {
            this.namespace = A, this.schemas = Q, this.exceptions = B
        }
        static
        for (A) {
            if (!Oh.registries.has(A)) Oh.registries.set(A, new Oh(A));
            return Oh.registries.get(A)
        }
        register(A, Q) {
            let B = this.normalizeShapeId(A);
            Oh.for(B.split("#")[0]).schemas.set(B, Q)
        }
        getSchema(A) {
            let Q = this.normalizeShapeId(A);
            if (!this.schemas.has(Q)) throw Error(`@smithy/core/schema - schema not found for ${Q}`);
            return this.schemas.get(Q)
        }
        registerError(A, Q) {
            let B = A,
                G = Oh.for(B[1]);
            G.schemas.set(B[1] + "#" + B[2], B), G.exceptions.set(B, Q)
        }
        getErrorCtor(A) {
            let Q = A;
            return Oh.for(Q[1]).exceptions.get(Q)
        }
        getBaseException() {
            for (let A of this.exceptions.keys())
                if (Array.isArray(A)) {
                    let [, Q, B] = A, G = Q + "#" + B;
                    if (G.startsWith("smithy.ts.sdk.synthetic.") && G.endsWith("ServiceException")) return A
                } return
        }
        find(A) {
            return [...this.schemas.values()].find(A)
        }
        clear() {
            this.schemas.clear(), this.exceptions.clear()
        }
        normalizeShapeId(A) {
            if (A.includes("#")) return A;
            return this.namespace + "#" + A
        }
    }
    tm4.ErrorSchema = WlA;
    tm4.ListSchema = JlA;
    tm4.MapSchema = XlA;
    tm4.NormalizedSchema = Mh;
    tm4.OperationSchema = IlA;
    tm4.SCHEMA = sm4;
    tm4.Schema = qU;
    tm4.SimpleSchema = S$A;
    tm4.StructureSchema = P$A;
    tm4.TypeRegistry = Oh;
    tm4.deref = YlA;
    tm4.deserializerMiddlewareOption = iDQ;
    tm4.error = am4;
    tm4.getSchemaSerdePlugin = pm4;
    tm4.isStaticSchema = aDQ;
    tm4.list = cm4;
    tm4.map = lm4;
    tm4.op = im4;
    tm4.operation = cR1;
    tm4.serializerMiddlewareOption = nDQ;
    tm4.sim = om4;
    tm4.simAdapter = rm4;
    tm4.struct = nm4;
    tm4.translateTraits = T$A
});
