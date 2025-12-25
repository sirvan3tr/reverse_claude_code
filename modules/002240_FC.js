var FC = U((u7A) => {
    var lwQ = Xy(),
        MP1 = LU(),
        NP1 = wP1(),
        n46 = vJ(),
        pwQ = NU();
    class iwQ {
        config;
        middlewareStack = lwQ.constructStack();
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
    var qP1 = "***SensitiveInformation***";

    function LP1(A, Q) {
        if (Q == null) return Q;
        let B = n46.NormalizedSchema.of(A);
        if (B.getMergedTraits().sensitive) return qP1;
        if (B.isListSchema()) {
            if (!!B.getValueSchema().getMergedTraits().sensitive) return qP1
        } else if (B.isMapSchema()) {
            if (!!B.getKeySchema().getMergedTraits().sensitive || !!B.getValueSchema().getMergedTraits().sensitive) return qP1
        } else if (B.isStructSchema() && typeof Q === "object") {
            let G = Q,
                Z = {};
            for (let [Y, J] of B.structIterator())
                if (G[Y] != null) Z[Y] = LP1(J, G[Y]);
            return Z
        }
        return Q
    }
    class RP1 {
        middlewareStack = lwQ.constructStack();
        schema;
        static classBuilder() {
            return new nwQ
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
                    [NP1.SMITHY_CONTEXT_KEY]: {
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
    class nwQ {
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
            return Q = class extends RP1 {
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
                        inputFilterSensitiveLog: A._inputFilterSensitiveLog ?? (Y ? LP1.bind(null, J) : (I) => I),
                        outputFilterSensitiveLog: A._outputFilterSensitiveLog ?? (Y ? LP1.bind(null, X) : (I) => I),
                        smithyContext: A._smithyContext,
                        additionalContext: A._additionalContext
                    })
                }
                serialize = A._serializer;
                deserialize = A._deserializer
            }
        }
    }
    var a46 = "***SensitiveInformation***",
        o46 = (A, Q) => {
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
    class g7A extends Error {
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
            return g7A.prototype.isPrototypeOf(Q) || Boolean(Q.$fault) && Boolean(Q.$metadata) && (Q.$fault === "client" || Q.$fault === "server")
        }
        static[Symbol.hasInstance](A) {
            if (!A) return !1;
            let Q = A;
            if (this === g7A) return g7A.isInstance(A);
            if (g7A.isInstance(A)) {
                if (Q.name && this.name) return this.prototype.isPrototypeOf(A) || Q.name === this.name;
                return this.prototype.isPrototypeOf(A)
            }
            return !1
        }
    }
    var awQ = (A, Q = {}) => {
            Object.entries(Q).filter(([, G]) => G !== void 0).forEach(([G, Z]) => {
                if (A[G] == null || A[G] === "") A[G] = Z
            });
            let B = A.message || A.Message || "UnknownError";
            return A.message = B, delete A.Message, A
        },
        owQ = ({
            output: A,
            parsedBody: Q,
            exceptionCtor: B,
            errorCode: G
        }) => {
            let Z = s46(A),
                Y = Z.httpStatusCode ? Z.httpStatusCode + "" : void 0,
                J = new B({
                    name: Q?.code || Q?.Code || G || Y || "UnknownError",
                    $fault: "client",
                    $metadata: Z
                });
            throw awQ(J, Q)
        },
        r46 = (A) => {
            return ({
                output: Q,
                parsedBody: B,
                errorCode: G
            }) => {
                owQ({
                    output: Q,
                    parsedBody: B,
                    exceptionCtor: A,
                    errorCode: G
                })
            }
        },
        s46 = (A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }),
        t46 = (A) => {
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
        cwQ = !1,
        e46 = (A) => {
            if (A && !cwQ && parseInt(A.substring(1, A.indexOf("."))) < 16) cwQ = !0
        },
        A66 = (A) => {
            let Q = [];
            for (let B in NP1.AlgorithmId) {
                let G = NP1.AlgorithmId[B];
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
        Q66 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        B66 = (A) => {
            return {
                setRetryStrategy(Q) {
                    A.retryStrategy = Q
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        },
        G66 = (A) => {
            let Q = {};
            return Q.retryStrategy = A.retryStrategy(), Q
        },
        rwQ = (A) => {
            return Object.assign(A66(A), B66(A))
        },
        Z66 = rwQ,
        Y66 = (A) => {
            return Object.assign(Q66(A), G66(A))
        },
        J66 = (A) => Array.isArray(A) ? A : [A],
        swQ = (A) => {
            for (let B in A)
                if (A.hasOwnProperty(B) && A[B]["#text"] !== void 0) A[B] = A[B]["#text"];
                else if (typeof A[B] === "object" && A[B] !== null) A[B] = swQ(A[B]);
            return A
        },
        X66 = (A) => {
            return A != null
        };
    class twQ {
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    }

    function ewQ(A, Q, B) {
        let G, Z, Y;
        if (typeof Q > "u" && typeof B > "u") G = {}, Y = A;
        else if (G = A, typeof Q === "function") return Z = Q, Y = B, K66(G, Z, Y);
        else Y = Q;
        for (let J of Object.keys(Y)) {
            if (!Array.isArray(Y[J])) {
                G[J] = Y[J];
                continue
            }
            AqQ(G, null, Y, J)
        }
        return G
    }
    var I66 = (A) => {
            let Q = {};
            for (let [B, G] of Object.entries(A || {})) Q[B] = [, G];
            return Q
        },
        W66 = (A, Q) => {
            let B = {};
            for (let G in Q) AqQ(B, A, Q, G);
            return B
        },
        K66 = (A, Q, B) => {
            return ewQ(A, Object.entries(B).reduce((G, [Z, Y]) => {
                if (Array.isArray(Y)) G[Z] = Y;
                else if (typeof Y === "function") G[Z] = [Q, Y()];
                else G[Z] = [Q, Y];
                return G
            }, {}))
        },
        AqQ = (A, Q, B, G) => {
            if (Q !== null) {
                let J = B[G];
                if (typeof J === "function") J = [, J];
                let [X = V66, I = H66, W = G] = J;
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
        V66 = (A) => A != null,
        H66 = (A) => A,
        D66 = (A) => {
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
        F66 = (A) => A.toISOString().replace(".000Z", "Z"),
        OP1 = (A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((Q) => Q != null).map(OP1);
            if (typeof A === "object") {
                let Q = {};
                for (let B of Object.keys(A)) {
                    if (A[B] == null) continue;
                    Q[B] = OP1(A[B])
                }
                return Q
            }
            return A
        };
    Object.defineProperty(u7A, "collectBody", {
        enumerable: !0,
        get: function() {
            return MP1.collectBody
        }
    });
    Object.defineProperty(u7A, "extendedEncodeURIComponent", {
        enumerable: !0,
        get: function() {
            return MP1.extendedEncodeURIComponent
        }
    });
    Object.defineProperty(u7A, "resolvedPath", {
        enumerable: !0,
        get: function() {
            return MP1.resolvedPath
        }
    });
    u7A.Client = iwQ;
    u7A.Command = RP1;
    u7A.NoOpLogger = twQ;
    u7A.SENSITIVE_STRING = a46;
    u7A.ServiceException = g7A;
    u7A._json = OP1;
    u7A.convertMap = I66;
    u7A.createAggregatedClient = o46;
    u7A.decorateServiceException = awQ;
    u7A.emitWarningIfUnsupportedVersion = e46;
    u7A.getArrayIfSingleItem = J66;
    u7A.getDefaultClientConfiguration = Z66;
    u7A.getDefaultExtensionConfiguration = rwQ;
    u7A.getValueFromTextNode = swQ;
    u7A.isSerializableHeaderValue = X66;
    u7A.loadConfigsForDefaultMode = t46;
    u7A.map = ewQ;
    u7A.resolveDefaultRuntimeConfig = Y66;
    u7A.serializeDateTime = F66;
    u7A.serializeFloat = D66;
    u7A.take = W66;
    u7A.throwDefaultError = owQ;
    u7A.withBaseException = r46;
    Object.keys(pwQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(u7A, A)) Object.defineProperty(u7A, A, {
            enumerable: !0,
            get: function() {
                return pwQ[A]
            }
        })
    })
});
