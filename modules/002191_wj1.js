var wj1 = U((_7A) => {
    var gzQ = Xy(),
        $j1 = LU(),
        Ej1 = f_1(),
        yo4 = vJ(),
        fzQ = NU();
    class uzQ {
        config;
        middlewareStack = gzQ.constructStack();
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
    var Fj1 = "***SensitiveInformation***";

    function zj1(A, Q) {
        if (Q == null) return Q;
        let B = yo4.NormalizedSchema.of(A);
        if (B.getMergedTraits().sensitive) return Fj1;
        if (B.isListSchema()) {
            if (!!B.getValueSchema().getMergedTraits().sensitive) return Fj1
        } else if (B.isMapSchema()) {
            if (!!B.getKeySchema().getMergedTraits().sensitive || !!B.getValueSchema().getMergedTraits().sensitive) return Fj1
        } else if (B.isStructSchema() && typeof Q === "object") {
            let G = Q,
                Z = {};
            for (let [Y, J] of B.structIterator())
                if (G[Y] != null) Z[Y] = zj1(J, G[Y]);
            return Z
        }
        return Q
    }
    class Uj1 {
        middlewareStack = gzQ.constructStack();
        schema;
        static classBuilder() {
            return new mzQ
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
                    [Ej1.SMITHY_CONTEXT_KEY]: {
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
    class mzQ {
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
            return Q = class extends Uj1 {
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
                        inputFilterSensitiveLog: A._inputFilterSensitiveLog ?? (Y ? zj1.bind(null, J) : (I) => I),
                        outputFilterSensitiveLog: A._outputFilterSensitiveLog ?? (Y ? zj1.bind(null, X) : (I) => I),
                        smithyContext: A._smithyContext,
                        additionalContext: A._additionalContext
                    })
                }
                serialize = A._serializer;
                deserialize = A._deserializer
            }
        }
    }
    var vo4 = "***SensitiveInformation***",
        ko4 = (A, Q) => {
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
    class R7A extends Error {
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
            return R7A.prototype.isPrototypeOf(Q) || Boolean(Q.$fault) && Boolean(Q.$metadata) && (Q.$fault === "client" || Q.$fault === "server")
        }
        static[Symbol.hasInstance](A) {
            if (!A) return !1;
            let Q = A;
            if (this === R7A) return R7A.isInstance(A);
            if (R7A.isInstance(A)) {
                if (Q.name && this.name) return this.prototype.isPrototypeOf(A) || Q.name === this.name;
                return this.prototype.isPrototypeOf(A)
            }
            return !1
        }
    }
    var dzQ = (A, Q = {}) => {
            Object.entries(Q).filter(([, G]) => G !== void 0).forEach(([G, Z]) => {
                if (A[G] == null || A[G] === "") A[G] = Z
            });
            let B = A.message || A.Message || "UnknownError";
            return A.message = B, delete A.Message, A
        },
        pzQ = ({
            output: A,
            parsedBody: Q,
            exceptionCtor: B,
            errorCode: G
        }) => {
            let Z = fo4(A),
                Y = Z.httpStatusCode ? Z.httpStatusCode + "" : void 0,
                J = new B({
                    name: Q?.code || Q?.Code || G || Y || "UnknownError",
                    $fault: "client",
                    $metadata: Z
                });
            throw dzQ(J, Q)
        },
        bo4 = (A) => {
            return ({
                output: Q,
                parsedBody: B,
                errorCode: G
            }) => {
                pzQ({
                    output: Q,
                    parsedBody: B,
                    exceptionCtor: A,
                    errorCode: G
                })
            }
        },
        fo4 = (A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }),
        ho4 = (A) => {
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
        hzQ = !1,
        go4 = (A) => {
            if (A && !hzQ && parseInt(A.substring(1, A.indexOf("."))) < 16) hzQ = !0
        },
        uo4 = (A) => {
            let Q = [];
            for (let B in Ej1.AlgorithmId) {
                let G = Ej1.AlgorithmId[B];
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
        mo4 = (A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        },
        do4 = (A) => {
            return {
                setRetryStrategy(Q) {
                    A.retryStrategy = Q
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        },
        po4 = (A) => {
            let Q = {};
            return Q.retryStrategy = A.retryStrategy(), Q
        },
        czQ = (A) => {
            return Object.assign(uo4(A), do4(A))
        },
        co4 = czQ,
        lo4 = (A) => {
            return Object.assign(mo4(A), po4(A))
        },
        io4 = (A) => Array.isArray(A) ? A : [A],
        lzQ = (A) => {
            for (let B in A)
                if (A.hasOwnProperty(B) && A[B]["#text"] !== void 0) A[B] = A[B]["#text"];
                else if (typeof A[B] === "object" && A[B] !== null) A[B] = lzQ(A[B]);
            return A
        },
        no4 = (A) => {
            return A != null
        };
    class izQ {
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    }

    function nzQ(A, Q, B) {
        let G, Z, Y;
        if (typeof Q > "u" && typeof B > "u") G = {}, Y = A;
        else if (G = A, typeof Q === "function") return Z = Q, Y = B, ro4(G, Z, Y);
        else Y = Q;
        for (let J of Object.keys(Y)) {
            if (!Array.isArray(Y[J])) {
                G[J] = Y[J];
                continue
            }
            azQ(G, null, Y, J)
        }
        return G
    }
    var ao4 = (A) => {
            let Q = {};
            for (let [B, G] of Object.entries(A || {})) Q[B] = [, G];
            return Q
        },
        oo4 = (A, Q) => {
            let B = {};
            for (let G in Q) azQ(B, A, Q, G);
            return B
        },
        ro4 = (A, Q, B) => {
            return nzQ(A, Object.entries(B).reduce((G, [Z, Y]) => {
                if (Array.isArray(Y)) G[Z] = Y;
                else if (typeof Y === "function") G[Z] = [Q, Y()];
                else G[Z] = [Q, Y];
                return G
            }, {}))
        },
        azQ = (A, Q, B, G) => {
            if (Q !== null) {
                let J = B[G];
                if (typeof J === "function") J = [, J];
                let [X = so4, I = to4, W = G] = J;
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
        so4 = (A) => A != null,
        to4 = (A) => A,
        eo4 = (A) => {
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
        Ar4 = (A) => A.toISOString().replace(".000Z", "Z"),
        Cj1 = (A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((Q) => Q != null).map(Cj1);
            if (typeof A === "object") {
                let Q = {};
                for (let B of Object.keys(A)) {
                    if (A[B] == null) continue;
                    Q[B] = Cj1(A[B])
                }
                return Q
            }
            return A
        };
    Object.defineProperty(_7A, "collectBody", {
        enumerable: !0,
        get: function() {
            return $j1.collectBody
        }
    });
    Object.defineProperty(_7A, "extendedEncodeURIComponent", {
        enumerable: !0,
        get: function() {
            return $j1.extendedEncodeURIComponent
        }
    });
    Object.defineProperty(_7A, "resolvedPath", {
        enumerable: !0,
        get: function() {
            return $j1.resolvedPath
        }
    });
    _7A.Client = uzQ;
    _7A.Command = Uj1;
    _7A.NoOpLogger = izQ;
    _7A.SENSITIVE_STRING = vo4;
    _7A.ServiceException = R7A;
    _7A._json = Cj1;
    _7A.convertMap = ao4;
    _7A.createAggregatedClient = ko4;
    _7A.decorateServiceException = dzQ;
    _7A.emitWarningIfUnsupportedVersion = go4;
    _7A.getArrayIfSingleItem = io4;
    _7A.getDefaultClientConfiguration = co4;
    _7A.getDefaultExtensionConfiguration = czQ;
    _7A.getValueFromTextNode = lzQ;
    _7A.isSerializableHeaderValue = no4;
    _7A.loadConfigsForDefaultMode = ho4;
    _7A.map = nzQ;
    _7A.resolveDefaultRuntimeConfig = lo4;
    _7A.serializeDateTime = Ar4;
    _7A.serializeFloat = eo4;
    _7A.take = oo4;
    _7A.throwDefaultError = pzQ;
    _7A.withBaseException = bo4;
    Object.keys(fzQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(_7A, A)) Object.defineProperty(_7A, A, {
            enumerable: !0,
            get: function() {
                return fzQ[A]
            }
        })
    })
});
