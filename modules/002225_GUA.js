var GUA = U((k7A) => {
    var jUQ = Xy(),
        gT1 = LU(),
        bT1 = vT1(),
        bQ6 = vJ(),
        RUQ = NU();
    class TUQ {
        config;
        middlewareStack = jUQ.constructStack();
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
    var kT1 = "***SensitiveInformation***";

    function fT1(A, Q) {
        if (Q == null) return Q;
        let B = bQ6.NormalizedSchema.of(A);
        if (B.getMergedTraits().sensitive) return kT1;
        if (B.isListSchema()) {
            if (!!B.getValueSchema().getMergedTraits().sensitive) return kT1
        } else if (B.isMapSchema()) {
            if (!!B.getKeySchema().getMergedTraits().sensitive || !!B.getValueSchema().getMergedTraits().sensitive) return kT1
        } else if (B.isStructSchema() && typeof Q === "object") {
            let G = Q,
                Z = {};
            for (let [Y, J] of B.structIterator())
                if (G[Y] != null) Z[Y] = fT1(J, G[Y]);
            return Z
        }
        return Q
    }
    class uT1 {
        middlewareStack = jUQ.constructStack();
        schema;
        static classBuilder() {
            return new PUQ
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
                    [bT1.SMITHY_CONTEXT_KEY]: {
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
    class PUQ {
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
            return Q = class extends uT1 {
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
                        inputFilterSensitiveLog: A._inputFilterSensitiveLog ?? (Y ? fT1.bind(null, J) : (I) => I),
                        outputFilterSensitiveLog: A._outputFilterSensitiveLog ?? (Y ? fT1.bind(null, X) : (I) => I),
                        smithyContext: A._smithyContext,
                        additionalContext: A._additionalContext
                    })
                }
                serialize = A._serializer;
                deserialize = A._deserializer
            }
        }
    }
    var fQ6 = "***SensitiveInformation***",
        hQ6 = (A, Q) => {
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
    class v7A extends Error {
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
            return v7A.prototype.isPrototypeOf(Q) || Boolean(Q.$fault) && Boolean(Q.$metadata) && (Q.$fault === "client" || Q.$fault === "server")
        }
        static[Symbol.hasInstance](A) {
            if (!A) return !1;
            let Q = A;
            if (this === v7A) return v7A.isInstance(A);
            if (v7A.isInstance(A)) {
                if (Q.name && this.name) return this.prototype.isPrototypeOf(A) || Q.name === this.name;
                return this.prototype.isPrototypeOf(A)
            }
            return !1
        }
    }
    var SUQ = (A, Q = {}) => {
            Object.entries(Q).filter(([, G]) => G !== void 0).forEach(([G, Z]) => {
                if (A[G] == null || A[G] === "") A[G] = Z
            });
            let B = A.message || A.Message || "UnknownError";
            return A.message = B, delete A.Message, A
        },
        xUQ = ({
            output: A,
            parsedBody: Q,
            exceptionCtor: B,
            errorCode: G
        }) => {
            let Z = uQ6(A),
                Y = Z.httpStatusCode ? Z.httpStatusCode + "" : void 0,
                J = new B({
                    name: Q?.code || Q?.Code || G || Y || "UnknownError",
                    $fault: "client",
                    $metadata: Z
                });
            throw SUQ(J, Q)
        },
        gQ6 = (A) => {
            return ({
                output: Q,
                parsedBody: B,
                errorCode: G
            }) => {
                xUQ({
                    output: Q,
                    parsedBody: B,
                    exceptionCtor: A,
                    errorCode: G
                })
            }
        },
        uQ6 = (A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }),
        mQ6 = (A) => {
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
        _UQ = !1,
        dQ6 = (A) => {
            if (A && !_UQ && parseInt(A.substring(1, A.indexOf("."))) < 16) _UQ = !0
        },
        pQ6 = (A) => {
            let Q = [];
            for (let B in bT1.AlgorithmId) {
                let G = bT1.AlgorithmId[B];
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
        cQ6 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        lQ6 = (A) => {
            return {
                setRetryStrategy(Q) {
                    A.retryStrategy = Q
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        },
        iQ6 = (A) => {
            let Q = {};
            return Q.retryStrategy = A.retryStrategy(), Q
        },
        yUQ = (A) => {
            return Object.assign(pQ6(A), lQ6(A))
        },
        nQ6 = yUQ,
        aQ6 = (A) => {
            return Object.assign(cQ6(A), iQ6(A))
        },
        oQ6 = (A) => Array.isArray(A) ? A : [A],
        vUQ = (A) => {
            for (let B in A)
                if (A.hasOwnProperty(B) && A[B]["#text"] !== void 0) A[B] = A[B]["#text"];
                else if (typeof A[B] === "object" && A[B] !== null) A[B] = vUQ(A[B]);
            return A
        },
        rQ6 = (A) => {
            return A != null
        };
    class kUQ {
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    }

    function bUQ(A, Q, B) {
        let G, Z, Y;
        if (typeof Q > "u" && typeof B > "u") G = {}, Y = A;
        else if (G = A, typeof Q === "function") return Z = Q, Y = B, eQ6(G, Z, Y);
        else Y = Q;
        for (let J of Object.keys(Y)) {
            if (!Array.isArray(Y[J])) {
                G[J] = Y[J];
                continue
            }
            fUQ(G, null, Y, J)
        }
        return G
    }
    var sQ6 = (A) => {
            let Q = {};
            for (let [B, G] of Object.entries(A || {})) Q[B] = [, G];
            return Q
        },
        tQ6 = (A, Q) => {
            let B = {};
            for (let G in Q) fUQ(B, A, Q, G);
            return B
        },
        eQ6 = (A, Q, B) => {
            return bUQ(A, Object.entries(B).reduce((G, [Z, Y]) => {
                if (Array.isArray(Y)) G[Z] = Y;
                else if (typeof Y === "function") G[Z] = [Q, Y()];
                else G[Z] = [Q, Y];
                return G
            }, {}))
        },
        fUQ = (A, Q, B, G) => {
            if (Q !== null) {
                let J = B[G];
                if (typeof J === "function") J = [, J];
                let [X = AB6, I = QB6, W = G] = J;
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
        AB6 = (A) => A != null,
        QB6 = (A) => A,
        BB6 = (A) => {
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
        GB6 = (A) => A.toISOString().replace(".000Z", "Z"),
        hT1 = (A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((Q) => Q != null).map(hT1);
            if (typeof A === "object") {
                let Q = {};
                for (let B of Object.keys(A)) {
                    if (A[B] == null) continue;
                    Q[B] = hT1(A[B])
                }
                return Q
            }
            return A
        };
    Object.defineProperty(k7A, "collectBody", {
        enumerable: !0,
        get: function() {
            return gT1.collectBody
        }
    });
    Object.defineProperty(k7A, "extendedEncodeURIComponent", {
        enumerable: !0,
        get: function() {
            return gT1.extendedEncodeURIComponent
        }
    });
    Object.defineProperty(k7A, "resolvedPath", {
        enumerable: !0,
        get: function() {
            return gT1.resolvedPath
        }
    });
    k7A.Client = TUQ;
    k7A.Command = uT1;
    k7A.NoOpLogger = kUQ;
    k7A.SENSITIVE_STRING = fQ6;
    k7A.ServiceException = v7A;
    k7A._json = hT1;
    k7A.convertMap = sQ6;
    k7A.createAggregatedClient = hQ6;
    k7A.decorateServiceException = SUQ;
    k7A.emitWarningIfUnsupportedVersion = dQ6;
    k7A.getArrayIfSingleItem = oQ6;
    k7A.getDefaultClientConfiguration = nQ6;
    k7A.getDefaultExtensionConfiguration = yUQ;
    k7A.getValueFromTextNode = vUQ;
    k7A.isSerializableHeaderValue = rQ6;
    k7A.loadConfigsForDefaultMode = mQ6;
    k7A.map = bUQ;
    k7A.resolveDefaultRuntimeConfig = aQ6;
    k7A.serializeDateTime = GB6;
    k7A.serializeFloat = BB6;
    k7A.take = tQ6;
    k7A.throwDefaultError = xUQ;
    k7A.withBaseException = gQ6;
    Object.keys(RUQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(k7A, A)) Object.defineProperty(k7A, A, {
            enumerable: !0,
            get: function() {
                return RUQ[A]
            }
        })
    })
});
