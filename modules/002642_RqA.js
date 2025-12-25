var RqA = U((_ZA) => {
    var kaQ = Xy(),
        mu1 = LU(),
        hu1 = bu1(),
        sU8 = vJ(),
        yaQ = NU();
    class baQ {
        config;
        middlewareStack = kaQ.constructStack();
        initConfig;
        handlers;
        constructor(A) {
            this.config = A
        }
        send(A, Q, B) {
            let G = typeof Q !== "function" ? Q : void 0,
                Z = typeof Q === "function" ? Q : B,
                Y = G === void 0 && this.config.cacheMiddleware === !0,
                J;
            if (Y) {
                if (!this.handlers) this.handlers = new WeakMap;
                let X = this.handlers;
                if (X.has(A.constructor)) J = X.get(A.constructor);
                else J = A.resolveMiddleware(this.middlewareStack, this.config, G), X.set(A.constructor, J)
            } else delete this.handlers, J = A.resolveMiddleware(this.middlewareStack, this.config, G);
            if (Z) J(A).then((X) => Z(null, X.output), (X) => Z(X)).catch(() => {});
            else return J(A).then((X) => X.output)
        }
        destroy() {
            this.config?.requestHandler?.destroy?.(), delete this.handlers
        }
    }
    var fu1 = "***SensitiveInformation***";

    function gu1(A, Q) {
        if (Q == null) return Q;
        let B = sU8.NormalizedSchema.of(A);
        if (B.getMergedTraits().sensitive) return fu1;
        if (B.isListSchema()) {
            if (!!B.getValueSchema().getMergedTraits().sensitive) return fu1
        } else if (B.isMapSchema()) {
            if (!!B.getKeySchema().getMergedTraits().sensitive || !!B.getValueSchema().getMergedTraits().sensitive) return fu1
        } else if (B.isStructSchema() && typeof Q === "object") {
            let G = Q,
                Z = {};
            for (let [Y, J] of B.structIterator())
                if (G[Y] != null) Z[Y] = gu1(J, G[Y]);
            return Z
        }
        return Q
    }
    class du1 {
        middlewareStack = kaQ.constructStack();
        schema;
        static classBuilder() {
            return new faQ
        }
        resolveMiddlewareWithContext(A, Q, B, {
            middlewareFn: G,
            clientName: Z,
            commandName: Y,
            inputFilterSensitiveLog: J,
            outputFilterSensitiveLog: X,
            smithyContext: I,
            additionalContext: W,
            CommandCtor: K
        }) {
            for (let E of G.bind(this)(K, A, Q, B)) this.middlewareStack.use(E);
            let V = A.concat(this.middlewareStack),
                {
                    logger: H
                } = Q,
                D = {
                    logger: H,
                    clientName: Z,
                    commandName: Y,
                    inputFilterSensitiveLog: J,
                    outputFilterSensitiveLog: X,
                    [hu1.SMITHY_CONTEXT_KEY]: {
                        commandInstance: this,
                        ...I
                    },
                    ...W
                },
                {
                    requestHandler: F
                } = Q;
            return V.resolve((E) => F.handle(E.request, B || {}), D)
        }
    }
    class faQ {
        _init = () => {};
        _ep = {};
        _middlewareFn = () => [];
        _commandName = "";
        _clientName = "";
        _additionalContext = {};
        _smithyContext = {};
        _inputFilterSensitiveLog = void 0;
        _outputFilterSensitiveLog = void 0;
        _serializer = null;
        _deserializer = null;
        _operationSchema;
        init(A) {
            this._init = A
        }
        ep(A) {
            return this._ep = A, this
        }
        m(A) {
            return this._middlewareFn = A, this
        }
        s(A, Q, B = {}) {
            return this._smithyContext = {
                service: A,
                operation: Q,
                ...B
            }, this
        }
        c(A = {}) {
            return this._additionalContext = A, this
        }
        n(A, Q) {
            return this._clientName = A, this._commandName = Q, this
        }
        f(A = (B) => B, Q = (B) => B) {
            return this._inputFilterSensitiveLog = A, this._outputFilterSensitiveLog = Q, this
        }
        ser(A) {
            return this._serializer = A, this
        }
        de(A) {
            return this._deserializer = A, this
        }
        sc(A) {
            return this._operationSchema = A, this._smithyContext.operationSchema = A, this
        }
        build() {
            let A = this,
                Q;
            return Q = class extends du1 {
                input;
                static getEndpointParameterInstructions() {
                    return A._ep
                }
                constructor(...[B]) {
                    super();
                    this.input = B ?? {}, A._init(this), this.schema = A._operationSchema
                }
                resolveMiddleware(B, G, Z) {
                    let Y = A._operationSchema,
                        J = Y?.[4] ?? Y?.input,
                        X = Y?.[5] ?? Y?.output;
                    return this.resolveMiddlewareWithContext(B, G, Z, {
                        CommandCtor: Q,
                        middlewareFn: A._middlewareFn,
                        clientName: A._clientName,
                        commandName: A._commandName,
                        inputFilterSensitiveLog: A._inputFilterSensitiveLog ?? (Y ? gu1.bind(null, J) : (I) => I),
                        outputFilterSensitiveLog: A._outputFilterSensitiveLog ?? (Y ? gu1.bind(null, X) : (I) => I),
                        smithyContext: A._smithyContext,
                        additionalContext: A._additionalContext
                    })
                }
                serialize = A._serializer;
                deserialize = A._deserializer
            }
        }
    }
    var tU8 = "***SensitiveInformation***",
        eU8 = (A, Q) => {
            for (let B of Object.keys(A)) {
                let G = A[B],
                    Z = async function(J, X, I) {
                        let W = new G(J);
                        if (typeof X === "function") this.send(W, X);
                        else if (typeof I === "function") {
                            if (typeof X !== "object") throw Error(`Expected http options but got ${typeof X}`);
                            this.send(W, X || {}, I)
                        } else return this.send(W, X)
                    }, Y = (B[0].toLowerCase() + B.slice(1)).replace(/Command$/, "");
                Q.prototype[Y] = Z
            }
        };
    class RZA extends Error {
        $fault;
        $response;
        $retryable;
        $metadata;
        constructor(A) {
            super(A.message);
            Object.setPrototypeOf(this, Object.getPrototypeOf(this).constructor.prototype), this.name = A.name, this.$fault = A.$fault, this.$metadata = A.$metadata
        }
        static isInstance(A) {
            if (!A) return !1;
            let Q = A;
            return RZA.prototype.isPrototypeOf(Q) || Boolean(Q.$fault) && Boolean(Q.$metadata) && (Q.$fault === "client" || Q.$fault === "server")
        }
        static[Symbol.hasInstance](A) {
            if (!A) return !1;
            let Q = A;
            if (this === RZA) return RZA.isInstance(A);
            if (RZA.isInstance(A)) {
                if (Q.name && this.name) return this.prototype.isPrototypeOf(A) || Q.name === this.name;
                return this.prototype.isPrototypeOf(A)
            }
            return !1
        }
    }
    var haQ = (A, Q = {}) => {
            Object.entries(Q).filter(([, G]) => G !== void 0).forEach(([G, Z]) => {
                if (A[G] == null || A[G] === "") A[G] = Z
            });
            let B = A.message || A.Message || "UnknownError";
            return A.message = B, delete A.Message, A
        },
        gaQ = ({
            output: A,
            parsedBody: Q,
            exceptionCtor: B,
            errorCode: G
        }) => {
            let Z = Qw8(A),
                Y = Z.httpStatusCode ? Z.httpStatusCode + "" : void 0,
                J = new B({
                    name: Q?.code || Q?.Code || G || Y || "UnknownError",
                    $fault: "client",
                    $metadata: Z
                });
            throw haQ(J, Q)
        },
        Aw8 = (A) => {
            return ({
                output: Q,
                parsedBody: B,
                errorCode: G
            }) => {
                gaQ({
                    output: Q,
                    parsedBody: B,
                    exceptionCtor: A,
                    errorCode: G
                })
            }
        },
        Qw8 = (A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }),
        Bw8 = (A) => {
            switch (A) {
                case "standard":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "in-region":
                    return {
                        retryMode: "standard", connectionTimeout: 1100
                    };
                case "cross-region":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "mobile":
                    return {
                        retryMode: "standard", connectionTimeout: 30000
                    };
                default:
                    return {}
            }
        },
        vaQ = !1,
        Gw8 = (A) => {
            if (A && !vaQ && parseInt(A.substring(1, A.indexOf("."))) < 16) vaQ = !0
        },
        Zw8 = (A) => {
            let Q = [];
            for (let B in hu1.AlgorithmId) {
                let G = hu1.AlgorithmId[B];
                if (A[G] === void 0) continue;
                Q.push({
                    algorithmId: () => G,
                    checksumConstructor: () => A[G]
                })
            }
            return {
                addChecksumAlgorithm(B) {
                    Q.push(B)
                },
                checksumAlgorithms() {
                    return Q
                }
            }
        },
        Yw8 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        Jw8 = (A) => {
            return {
                setRetryStrategy(Q) {
                    A.retryStrategy = Q
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        },
        Xw8 = (A) => {
            let Q = {};
            return Q.retryStrategy = A.retryStrategy(), Q
        },
        uaQ = (A) => {
            return Object.assign(Zw8(A), Jw8(A))
        },
        Iw8 = uaQ,
        Ww8 = (A) => {
            return Object.assign(Yw8(A), Xw8(A))
        },
        Kw8 = (A) => Array.isArray(A) ? A : [A],
        maQ = (A) => {
            for (let B in A)
                if (A.hasOwnProperty(B) && A[B]["#text"] !== void 0) A[B] = A[B]["#text"];
                else if (typeof A[B] === "object" && A[B] !== null) A[B] = maQ(A[B]);
            return A
        },
        Vw8 = (A) => {
            return A != null
        };
    class daQ {
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    }

    function paQ(A, Q, B) {
        let G, Z, Y;
        if (typeof Q > "u" && typeof B > "u") G = {}, Y = A;
        else if (G = A, typeof Q === "function") return Z = Q, Y = B, Fw8(G, Z, Y);
        else Y = Q;
        for (let J of Object.keys(Y)) {
            if (!Array.isArray(Y[J])) {
                G[J] = Y[J];
                continue
            }
            caQ(G, null, Y, J)
        }
        return G
    }
    var Hw8 = (A) => {
            let Q = {};
            for (let [B, G] of Object.entries(A || {})) Q[B] = [, G];
            return Q
        },
        Dw8 = (A, Q) => {
            let B = {};
            for (let G in Q) caQ(B, A, Q, G);
            return B
        },
        Fw8 = (A, Q, B) => {
            return paQ(A, Object.entries(B).reduce((G, [Z, Y]) => {
                if (Array.isArray(Y)) G[Z] = Y;
                else if (typeof Y === "function") G[Z] = [Q, Y()];
                else G[Z] = [Q, Y];
                return G
            }, {}))
        },
        caQ = (A, Q, B, G) => {
            if (Q !== null) {
                let J = B[G];
                if (typeof J === "function") J = [, J];
                let [X = Ew8, I = zw8, W = G] = J;
                if (typeof X === "function" && X(Q[W]) || typeof X !== "function" && !!X) A[G] = I(Q[W]);
                return
            }
            let [Z, Y] = B[G];
            if (typeof Y === "function") {
                let J, X = Z === void 0 && (J = Y()) != null,
                    I = typeof Z === "function" && !!Z(void 0) || typeof Z !== "function" && !!Z;
                if (X) A[G] = J;
                else if (I) A[G] = Y()
            } else {
                let J = Z === void 0 && Y != null,
                    X = typeof Z === "function" && !!Z(Y) || typeof Z !== "function" && !!Z;
                if (J || X) A[G] = Y
            }
        },
        Ew8 = (A) => A != null,
        zw8 = (A) => A,
        Cw8 = (A) => {
            if (A !== A) return "NaN";
            switch (A) {
                case 1 / 0:
                    return "Infinity";
                case -1 / 0:
                    return "-Infinity";
                default:
                    return A
            }
        },
        $w8 = (A) => A.toISOString().replace(".000Z", "Z"),
        uu1 = (A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((Q) => Q != null).map(uu1);
            if (typeof A === "object") {
                let Q = {};
                for (let B of Object.keys(A)) {
                    if (A[B] == null) continue;
                    Q[B] = uu1(A[B])
                }
                return Q
            }
            return A
        };
    Object.defineProperty(_ZA, "collectBody", {
        enumerable: !0,
        get: function() {
            return mu1.collectBody
        }
    });
    Object.defineProperty(_ZA, "extendedEncodeURIComponent", {
        enumerable: !0,
        get: function() {
            return mu1.extendedEncodeURIComponent
        }
    });
    Object.defineProperty(_ZA, "resolvedPath", {
        enumerable: !0,
        get: function() {
            return mu1.resolvedPath
        }
    });
    _ZA.Client = baQ;
    _ZA.Command = du1;
    _ZA.NoOpLogger = daQ;
    _ZA.SENSITIVE_STRING = tU8;
    _ZA.ServiceException = RZA;
    _ZA._json = uu1;
    _ZA.convertMap = Hw8;
    _ZA.createAggregatedClient = eU8;
    _ZA.decorateServiceException = haQ;
    _ZA.emitWarningIfUnsupportedVersion = Gw8;
    _ZA.getArrayIfSingleItem = Kw8;
    _ZA.getDefaultClientConfiguration = Iw8;
    _ZA.getDefaultExtensionConfiguration = uaQ;
    _ZA.getValueFromTextNode = maQ;
    _ZA.isSerializableHeaderValue = Vw8;
    _ZA.loadConfigsForDefaultMode = Bw8;
    _ZA.map = paQ;
    _ZA.resolveDefaultRuntimeConfig = Ww8;
    _ZA.serializeDateTime = $w8;
    _ZA.serializeFloat = Cw8;
    _ZA.take = Dw8;
    _ZA.throwDefaultError = gaQ;
    _ZA.withBaseException = Aw8;
    Object.keys(yaQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(_ZA, A)) Object.defineProperty(_ZA, A, {
            enumerable: !0,
            get: function() {
                return yaQ[A]
            }
        })
    })
});
