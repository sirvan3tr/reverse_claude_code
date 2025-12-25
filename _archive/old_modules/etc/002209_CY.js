var CY = U((Ds4) => {
    var jj1 = OlA(),
        Kl = bG(),
        WCQ = KK(),
        nr4 = OU(),
        KCQ = t_1(),
        VCQ = Hj1(),
        fG = vJ(),
        Sh = wj1(),
        oD = LU(),
        qH = NU(),
        o$A = Lj1(),
        $CQ = kG(),
        pO = Rj1(),
        _j1 = {
            warningEmitted: !1
        },
        ar4 = (A) => {
            if (A && !_j1.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) _j1.warningEmitted = !0, process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`)
        };

    function or4(A, Q, B) {
        if (!A.$source) A.$source = {};
        return A.$source[Q] = B, A
    }

    function rr4(A, Q, B) {
        if (!A.__aws_sdk_context) A.__aws_sdk_context = {
            features: {}
        };
        else if (!A.__aws_sdk_context.features) A.__aws_sdk_context.features = {};
        A.__aws_sdk_context.features[Q] = B
    }

    function sr4(A, Q, B) {
        if (!A.$source) A.$source = {};
        return A.$source[Q] = B, A
    }
    var HCQ = (A) => jj1.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : void 0,
        Tj1 = (A) => new Date(Date.now() + A),
        tr4 = (A, Q) => Math.abs(Tj1(Q).getTime() - A) >= 300000,
        DCQ = (A, Q) => {
            let B = Date.parse(A);
            if (tr4(B, Q)) return B - Date.now();
            return Q
        },
        a$A = (A, Q) => {
            if (!Q) throw Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
            return Q
        },
        Pj1 = async (A) => {
            let Q = a$A("context", A.context),
                B = a$A("config", A.config),
                G = Q.endpointV2?.properties?.authSchemes?.[0],
                Y = await a$A("signer", B.signer)(G),
                J = A?.signingRegion,
                X = A?.signingRegionSet,
                I = A?.signingName;
            return {
                config: B,
                signer: Y,
                signingRegion: J,
                signingRegionSet: X,
                signingName: I
            }
        };
    class flA {
        async sign(A, Q, B) {
            if (!jj1.HttpRequest.isInstance(A)) throw Error("The request is not an instance of `HttpRequest` and cannot be signed");
            let G = await Pj1(B),
                {
                    config: Z,
                    signer: Y
                } = G,
                {
                    signingRegion: J,
                    signingName: X
                } = G,
                I = B.context;
            if (I?.authSchemes?.length ?? !1) {
                let [K, V] = I.authSchemes;
                if (K?.name === "sigv4a" && V?.name === "sigv4") J = V?.signingRegion ?? J, X = V?.signingName ?? X
            }
            return await Y.sign(A, {
                signingDate: Tj1(Z.systemClockOffset),
                signingRegion: J,
                signingService: X
            })
        }
        errorHandler(A) {
            return (Q) => {
                let B = Q.ServerTime ?? HCQ(Q.$response);
                if (B) {
                    let G = a$A("config", A.config),
                        Z = G.systemClockOffset;
                    if (G.systemClockOffset = DCQ(B, G.systemClockOffset), G.systemClockOffset !== Z && Q.$metadata) Q.$metadata.clockSkewCorrected = !0
                }
                throw Q
            }
        }
        successHandler(A, Q) {
            let B = HCQ(A);
            if (B) {
                let G = a$A("config", Q.config);
                G.systemClockOffset = DCQ(B, G.systemClockOffset)
            }
        }
    }
    var er4 = flA;
    class UCQ extends flA {
        async sign(A, Q, B) {
            if (!jj1.HttpRequest.isInstance(A)) throw Error("The request is not an instance of `HttpRequest` and cannot be signed");
            let {
                config: G,
                signer: Z,
                signingRegion: Y,
                signingRegionSet: J,
                signingName: X
            } = await Pj1(B), W = (await G.sigv4aSigningRegionSet?.() ?? J ?? [Y]).join(",");
            return await Z.sign(A, {
                signingDate: Tj1(G.systemClockOffset),
                signingRegion: W,
                signingService: X
            })
        }
    }
    var FCQ = (A) => typeof A === "string" && A.length > 0 ? A.split(",").map((Q) => Q.trim()) : [],
        wCQ = (A) => `AWS_BEARER_TOKEN_${A.replace(/[\s-]/g,"_").toUpperCase()}`,
        ECQ = "AWS_AUTH_SCHEME_PREFERENCE",
        zCQ = "auth_scheme_preference",
        As4 = {
            environmentVariableSelector: (A, Q) => {
                if (Q?.signingName) {
                    if (wCQ(Q.signingName) in A) return ["httpBearerAuth"]
                }
                if (!(ECQ in A)) return;
                return FCQ(A[ECQ])
            },
            configFileSelector: (A) => {
                if (!(zCQ in A)) return;
                return FCQ(A[zCQ])
            },
            default: []
        },
        Qs4 = (A) => {
            return A.sigv4aSigningRegionSet = Kl.normalizeProvider(A.sigv4aSigningRegionSet), A
        },
        Bs4 = {
            environmentVariableSelector(A) {
                if (A.AWS_SIGV4A_SIGNING_REGION_SET) return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map((Q) => Q.trim());
                throw new WCQ.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
                    tryNextLink: !0
                })
            },
            configFileSelector(A) {
                if (A.sigv4a_signing_region_set) return (A.sigv4a_signing_region_set ?? "").split(",").map((Q) => Q.trim());
                throw new WCQ.ProviderError("sigv4a_signing_region_set not set in profile.", {
                    tryNextLink: !0
                })
            },
            default: void 0
        },
        qCQ = (A) => {
            let Q = A.credentials,
                B = !!A.credentials,
                G = void 0;
            Object.defineProperty(A, "credentials", {
                set(W) {
                    if (W && W !== Q && W !== G) B = !0;
                    Q = W;
                    let K = Zs4(A, {
                            credentials: Q,
                            credentialDefaultProvider: A.credentialDefaultProvider
                        }),
                        V = Ys4(A, K);
                    if (B && !V.attributed) G = async (H) => V(H).then((D) => nr4.setCredentialFeature(D, "CREDENTIALS_CODE", "e")), G.memoized = V.memoized, G.configBound = V.configBound, G.attributed = !0;
                    else G = V
                },
                get() {
                    return G
                },
                enumerable: !0,
                configurable: !0
            }), A.credentials = Q;
            let {
                signingEscapePath: Z = !0,
                systemClockOffset: Y = A.systemClockOffset || 0,
                sha256: J
            } = A, X;
            if (A.signer) X = Kl.normalizeProvider(A.signer);
            else if (A.regionInfoProvider) X = () => Kl.normalizeProvider(A.region)().then(async (W) => [await A.regionInfoProvider(W, {
                useFipsEndpoint: await A.useFipsEndpoint(),
                useDualstackEndpoint: await A.useDualstackEndpoint()
            }) || {}, W]).then(([W, K]) => {
                let {
                    signingRegion: V,
                    signingService: H
                } = W;
                A.signingRegion = A.signingRegion || V || K, A.signingName = A.signingName || H || A.serviceId;
                let D = {
                    ...A,
                    credentials: A.credentials,
                    region: A.signingRegion,
                    service: A.signingName,
                    sha256: J,
                    uriEscapePath: Z
                };
                return new(A.signerConstructor || KCQ.SignatureV4)(D)
            });
            else X = async (W) => {
                W = Object.assign({}, {
                    name: "sigv4",
                    signingName: A.signingName || A.defaultSigningName,
                    signingRegion: await Kl.normalizeProvider(A.region)(),
                    properties: {}
                }, W);
                let {
                    signingRegion: K,
                    signingName: V
                } = W;
                A.signingRegion = A.signingRegion || K, A.signingName = A.signingName || V || A.serviceId;
                let H = {
                    ...A,
                    credentials: A.credentials,
                    region: A.signingRegion,
                    service: A.signingName,
                    sha256: J,
                    uriEscapePath: Z
                };
                return new(A.signerConstructor || KCQ.SignatureV4)(H)
            };
            return Object.assign(A, {
                systemClockOffset: Y,
                signingEscapePath: Z,
                signer: X
            })
        },
        Gs4 = qCQ;

    function Zs4(A, {
        credentials: Q,
        credentialDefaultProvider: B
    }) {
        let G;
        if (Q)
            if (!Q?.memoized) G = Kl.memoizeIdentityProvider(Q, Kl.isIdentityExpired, Kl.doesIdentityRequireRefresh);
            else G = Q;
        else if (B) G = Kl.normalizeProvider(B(Object.assign({}, A, {
            parentClientConfig: A
        })));
        else G = async () => {
            throw Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.")
        };
        return G.memoized = !0, G
    }

    function Ys4(A, Q) {
        if (Q.configBound) return Q;
        let B = async (G) => Q({
            ...G,
            callerClientConfig: A
        });
        return B.memoized = Q.memoized, B.configBound = !0, B
    }
    class j7A {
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
                W = fG.TypeRegistry.for(J);
            try {
                return {
                    errorSchema: Y?.(W, X) ?? W.getSchema(A),
                    errorMetadata: I
                }
            } catch (K) {
                G.message = G.message ?? G.Message ?? "UnknownError";
                let V = fG.TypeRegistry.for("smithy.ts.sdk.synthetic." + J),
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
                    G = Sh.decorateServiceException(A, Q);
                if (B) G.Message = B, G.message = B;
                return G
            }
            return Sh.decorateServiceException(A, Q)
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
    class NCQ extends VCQ.SmithyRpcV2CborProtocol {
        awsQueryCompatible;
        mixin;
        constructor({
            defaultNamespace: A,
            awsQueryCompatible: Q
        }) {
            super({
                defaultNamespace: A
            });
            this.awsQueryCompatible = !!Q, this.mixin = new j7A(this.awsQueryCompatible)
        }
        async serializeRequest(A, Q, B) {
            let G = await super.serializeRequest(A, Q, B);
            if (this.awsQueryCompatible) G.headers["x-amzn-query-mode"] = "true";
            return G
        }
        async handleError(A, Q, B, G, Z) {
            if (this.awsQueryCompatible) this.mixin.setQueryCompatError(G, B);
            let Y = VCQ.loadSmithyRpcV2CborErrorCode(B, G) ?? "Unknown",
                {
                    errorSchema: J,
                    errorMetadata: X
                } = await this.mixin.getErrorSchemaOrThrowBaseException(Y, this.options.defaultNamespace, B, G, Z),
                I = fG.NormalizedSchema.of(J),
                W = G.message ?? G.Message ?? "Unknown",
                V = new(fG.TypeRegistry.for(J[1]).getErrorCtor(J) ?? Error)(W),
                H = {};
            for (let [D, F] of I.structIterator()) H[D] = this.deserializer.readValue(F, G[D]);
            if (this.awsQueryCompatible) this.mixin.queryCompatOutput(G, H);
            throw this.mixin.decorateServiceException(Object.assign(V, X, {
                $fault: I.getMergedTraits().error,
                message: W
            }, H), G)
        }
    }
    var Js4 = (A) => {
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
        Xs4 = (A) => {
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
        Is4 = (A) => {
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
    class Vl {
        serdeContext;
        setSerdeContext(A) {
            this.serdeContext = A
        }
    }

    function Ws4(A, Q, B) {
        if (B?.source) {
            let G = B.source;
            if (typeof Q === "number") {
                if (Q > Number.MAX_SAFE_INTEGER || Q < Number.MIN_SAFE_INTEGER || G !== String(Q))
                    if (G.includes(".")) return new qH.NumericValue(G, "bigDecimal");
                    else return BigInt(G)
            }
        }
        return Q
    }
    var LCQ = (A, Q) => Sh.collectBody(A, Q).then((B) => (Q?.utf8Encoder ?? $CQ.toUtf8)(B)),
        Sj1 = (A, Q) => LCQ(A, Q).then((B) => {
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
        Ks4 = async (A, Q) => {
            let B = await Sj1(A, Q);
            return B.message = B.message ?? B.Message, B
        }, xj1 = (A, Q) => {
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
    class yj1 extends Vl {
        settings;
        constructor(A) {
            super();
            this.settings = A
        }
        async read(A, Q) {
            return this._read(A, typeof Q === "string" ? JSON.parse(Q, Ws4) : await Sj1(Q, this.serdeContext))
        }
        readObject(A, Q) {
            return this._read(A, Q)
        }
        _read(A, Q) {
            let B = Q !== null && typeof Q === "object",
                G = fG.NormalizedSchema.of(A);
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
            if (G.isBlobSchema() && typeof Q === "string") return o$A.fromBase64(Q);
            let Z = G.getMergedTraits().mediaType;
            if (G.isStringSchema() && typeof Q === "string" && Z) {
                if (Z === "application/json" || Z.endsWith("+json")) return qH.LazyJsonString.from(Q)
            }
            if (G.isTimestampSchema() && Q != null) switch (oD.determineTimestampFormat(G, this.settings)) {
                case 5:
                    return qH.parseRfc3339DateTimeWithOffset(Q);
                case 6:
                    return qH.parseRfc7231DateTime(Q);
                case 7:
                    return qH.parseEpochTimestamp(Q);
                default:
                    return console.warn("Missing timestamp format, parsing value with Date constructor:", Q), new Date(Q)
            }
            if (G.isBigIntegerSchema() && (typeof Q === "number" || typeof Q === "string")) return BigInt(Q);
            if (G.isBigDecimalSchema() && Q != null) {
                if (Q instanceof qH.NumericValue) return Q;
                let Y = Q;
                if (Y.type === "bigDecimal" && "string" in Y) return new qH.NumericValue(Y.string, Y.type);
                return new qH.NumericValue(String(Q), "bigDecimal")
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
                        if (X instanceof qH.NumericValue) Y[J] = X;
                        else Y[J] = this._read(G, X);
                    return Y
                } else return structuredClone(Q);
            return Q
        }
    }
    var CCQ = String.fromCharCode(925);
    class OCQ {
        values = new Map;
        counter = 0;
        stage = 0;
        createReplacer() {
            if (this.stage === 1) throw Error("@aws-sdk/core/protocols - JsonReplacer already created.");
            if (this.stage === 2) throw Error("@aws-sdk/core/protocols - JsonReplacer exhausted.");
            return this.stage = 1, (A, Q) => {
                if (Q instanceof qH.NumericValue) {
                    let B = `${CCQ+"nv"+this.counter++}_` + Q.string;
                    return this.values.set(`"${B}"`, Q.string), B
                }
                if (typeof Q === "bigint") {
                    let B = Q.toString(),
                        G = `${CCQ+"b"+this.counter++}_` + B;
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
    class vj1 extends Vl {
        settings;
        buffer;
        rootSchema;
        constructor(A) {
            super();
            this.settings = A
        }
        write(A, Q) {
            this.rootSchema = fG.NormalizedSchema.of(A), this.buffer = this._write(this.rootSchema, Q)
        }
        writeDiscriminatedDocument(A, Q) {
            if (this.write(A, Q), typeof this.buffer === "object") this.buffer.__type = fG.NormalizedSchema.of(A).getName(!0)
        }
        flush() {
            let {
                rootSchema: A
            } = this;
            if (this.rootSchema = void 0, A?.isStructSchema() || A?.isDocumentSchema()) {
                let Q = new OCQ;
                return Q.replaceInJson(JSON.stringify(this.buffer, Q.createReplacer(), 0))
            }
            return this.buffer
        }
        _write(A, Q, B) {
            let G = Q !== null && typeof Q === "object",
                Z = fG.NormalizedSchema.of(A);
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
                return (this.serdeContext?.base64Encoder ?? o$A.toBase64)(Q)
            }
            if ((Z.isTimestampSchema() || Z.isDocumentSchema()) && Q instanceof Date) switch (oD.determineTimestampFormat(Z, this.settings)) {
                case 5:
                    return Q.toISOString().replace(".000Z", "Z");
                case 6:
                    return qH.dateToUtcString(Q);
                case 7:
                    return Q.getTime() / 1000;
                default:
                    return console.warn("Missing timestamp format, using epoch seconds", Q), Q.getTime() / 1000
            }
            if (Z.isNumericSchema() && typeof Q === "number") {
                if (Math.abs(Q) === 1 / 0 || isNaN(Q)) return String(Q)
            }
            if (Z.isStringSchema()) {
                if (typeof Q > "u" && Z.isIdempotencyToken()) return qH.generateIdempotencyToken();
                let Y = Z.getMergedTraits().mediaType;
                if (Q != null && Y) {
                    if (Y === "application/json" || Y.endsWith("+json")) return qH.LazyJsonString.from(Q)
                }
            }
            if (Z.isDocumentSchema())
                if (G) {
                    let Y = Array.isArray(Q) ? [] : {};
                    for (let [J, X] of Object.entries(Q))
                        if (X instanceof qH.NumericValue) Y[J] = X;
                        else Y[J] = this._write(Z, X);
                    return Y
                } else return structuredClone(Q);
            return Q
        }
    }
    class hlA extends Vl {
        settings;
        constructor(A) {
            super();
            this.settings = A
        }
        createSerializer() {
            let A = new vj1(this.settings);
            return A.setSerdeContext(this.serdeContext), A
        }
        createDeserializer() {
            let A = new yj1(this.settings);
            return A.setSerdeContext(this.serdeContext), A
        }
    }
    class glA extends oD.RpcProtocol {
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
            this.serviceTarget = Q, this.codec = new hlA({
                timestampFormat: {
                    useTrait: !0,
                    default: 7
                },
                jsonName: !1
            }), this.serializer = this.codec.createSerializer(), this.deserializer = this.codec.createDeserializer(), this.awsQueryCompatible = !!B, this.mixin = new j7A(this.awsQueryCompatible)
        }
        async serializeRequest(A, Q, B) {
            let G = await super.serializeRequest(A, Q, B);
            if (!G.path.endsWith("/")) G.path += "/";
            if (Object.assign(G.headers, {
                    "content-type": `application/x-amz-json-${this.getJsonRpcVersion()}`,
                    "x-amz-target": `${this.serviceTarget}.${A.name}`
                }), this.awsQueryCompatible) G.headers["x-amzn-query-mode"] = "true";
            if (fG.deref(A.input) === "unit" || !G.body) G.body = "{}";
            return G
        }
        getPayloadCodec() {
            return this.codec
        }
        async handleError(A, Q, B, G, Z) {
            if (this.awsQueryCompatible) this.mixin.setQueryCompatError(G, B);
            let Y = xj1(B, G) ?? "Unknown",
                {
                    errorSchema: J,
                    errorMetadata: X
                } = await this.mixin.getErrorSchemaOrThrowBaseException(Y, this.options.defaultNamespace, B, G, Z),
                I = fG.NormalizedSchema.of(J),
                W = G.message ?? G.Message ?? "Unknown",
                V = new(fG.TypeRegistry.for(J[1]).getErrorCtor(J) ?? Error)(W),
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
    class MCQ extends glA {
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
    class RCQ extends glA {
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
    class _CQ extends oD.HttpBindingProtocol {
        serializer;
        deserializer;
        codec;
        mixin = new j7A;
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
            this.codec = new hlA(Q), this.serializer = new oD.HttpInterceptingShapeSerializer(this.codec.createSerializer(), Q), this.deserializer = new oD.HttpInterceptingShapeDeserializer(this.codec.createDeserializer(), Q)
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
                Z = fG.NormalizedSchema.of(A.input);
            if (!G.headers["content-type"]) {
                let Y = this.mixin.resolveRestContentType(this.getDefaultContentType(), Z);
                if (Y) G.headers["content-type"] = Y
            }
            if (G.body == null && G.headers["content-type"] === this.getDefaultContentType()) G.body = "{}";
            return G
        }
        async deserializeResponse(A, Q, B) {
            let G = await super.deserializeResponse(A, Q, B),
                Z = fG.NormalizedSchema.of(A.output);
            for (let [Y, J] of Z.structIterator())
                if (J.getMemberTraits().httpPayload && !(Y in G)) G[Y] = null;
            return G
        }
        async handleError(A, Q, B, G, Z) {
            let Y = xj1(B, G) ?? "Unknown",
                {
                    errorSchema: J,
                    errorMetadata: X
                } = await this.mixin.getErrorSchemaOrThrowBaseException(Y, this.options.defaultNamespace, B, G, Z),
                I = fG.NormalizedSchema.of(J),
                W = G.message ?? G.Message ?? "Unknown",
                V = new(fG.TypeRegistry.for(J[1]).getErrorCtor(J) ?? Error)(W);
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
    var Vs4 = (A) => {
        if (A == null) return;
        if (typeof A === "object" && "__type" in A) delete A.__type;
        return Sh.expectUnion(A)
    };
    class ulA extends Vl {
        settings;
        stringDeserializer;
        constructor(A) {
            super();
            this.settings = A, this.stringDeserializer = new oD.FromStringShapeDeserializer(A)
        }
        setSerdeContext(A) {
            this.serdeContext = A, this.stringDeserializer.setSerdeContext(A)
        }
        read(A, Q, B) {
            let G = fG.NormalizedSchema.of(A),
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
            let J = (this.serdeContext?.utf8Encoder ?? $CQ.toUtf8)(Q),
                X = this.parseXml(J);
            return this.readSchema(A, B ? X[B] : X)
        }
        readSchema(A, Q) {
            let B = fG.NormalizedSchema.of(A);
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
                    Q = pO.parseXML(A)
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
                return Sh.getValueFromTextNode(Z)
            }
            return {}
        }
    }
    class jCQ extends Vl {
        settings;
        buffer;
        constructor(A) {
            super();
            this.settings = A
        }
        write(A, Q, B = "") {
            if (this.buffer === void 0) this.buffer = "";
            let G = fG.NormalizedSchema.of(A);
            if (B && !B.endsWith(".")) B += ".";
            if (G.isBlobSchema()) {
                if (typeof Q === "string" || Q instanceof Uint8Array) this.writeKey(B), this.writeValue((this.serdeContext?.base64Encoder ?? o$A.toBase64)(Q))
            } else if (G.isBooleanSchema() || G.isNumericSchema() || G.isStringSchema()) {
                if (Q != null) this.writeKey(B), this.writeValue(String(Q));
                else if (G.isIdempotencyToken()) this.writeKey(B), this.writeValue(qH.generateIdempotencyToken())
            } else if (G.isBigIntegerSchema()) {
                if (Q != null) this.writeKey(B), this.writeValue(String(Q))
            } else if (G.isBigDecimalSchema()) {
                if (Q != null) this.writeKey(B), this.writeValue(Q instanceof qH.NumericValue ? Q.string : String(Q))
            } else if (G.isTimestampSchema()) {
                if (Q instanceof Date) switch (this.writeKey(B), oD.determineTimestampFormat(G, this.settings)) {
                    case 5:
                        this.writeValue(Q.toISOString().replace(".000Z", "Z"));
                        break;
                    case 6:
                        this.writeValue(Sh.dateToUtcString(Q));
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
            this.buffer += `&${oD.extendedEncodeURIComponent(A)}=`
        }
        writeValue(A) {
            this.buffer += oD.extendedEncodeURIComponent(A)
        }
    }
    class kj1 extends oD.RpcProtocol {
        options;
        serializer;
        deserializer;
        mixin = new j7A;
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
            this.serializer = new jCQ(Q), this.deserializer = new ulA(Q)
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
                }), fG.deref(A.input) === "unit" || !G.body) G.body = "";
            let Z = A.name.split("#")[1] ?? A.name;
            if (G.body = `Action=${Z}&Version=${this.options.version}` + G.body, G.body.endsWith("&")) G.body = G.body.slice(-1);
            return G
        }
        async deserializeResponse(A, Q, B) {
            let G = this.deserializer,
                Z = fG.NormalizedSchema.of(A.output),
                Y = {};
            if (B.statusCode >= 300) {
                let K = await oD.collectBody(B.body, Q);
                if (K.byteLength > 0) Object.assign(Y, await G.read(15, K));
                await this.handleError(A, Q, B, Y, this.deserializeMetadata(B))
            }
            for (let K in B.headers) {
                let V = B.headers[K];
                delete B.headers[K], B.headers[K.toLowerCase()] = V
            }
            let J = A.name.split("#")[1] ?? A.name,
                X = Z.isStructSchema() && this.useNestedResult() ? J + "Result" : void 0,
                I = await oD.collectBody(B.body, Q);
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
                    return F.find(($) => fG.NormalizedSchema.of($).getMergedTraits().awsQueryError?.[0] === E)
                }
            }), K = fG.NormalizedSchema.of(I), H = new(fG.TypeRegistry.for(I[1]).getErrorCtor(I) ?? Error)(X), D = {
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
    class TCQ extends kj1 {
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
    var PCQ = (A, Q) => LCQ(A, Q).then((B) => {
            if (B.length) {
                let G;
                try {
                    G = pO.parseXML(B)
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
                return Sh.getValueFromTextNode(J)
            }
            return {}
        }),
        Hs4 = async (A, Q) => {
            let B = await PCQ(A, Q);
            if (B.Error) B.Error.message = B.Error.message ?? B.Error.Message;
            return B
        }, SCQ = (A, Q) => {
            if (Q?.Error?.Code !== void 0) return Q.Error.Code;
            if (Q?.Code !== void 0) return Q.Code;
            if (A.statusCode == 404) return "NotFound"
        };
    class bj1 extends Vl {
        settings;
        stringBuffer;
        byteBuffer;
        buffer;
        constructor(A) {
            super();
            this.settings = A
        }
        write(A, Q) {
            let B = fG.NormalizedSchema.of(A);
            if (B.isStringSchema() && typeof Q === "string") this.stringBuffer = Q;
            else if (B.isBlobSchema()) this.byteBuffer = "byteLength" in Q ? Q : (this.serdeContext?.base64Decoder ?? o$A.fromBase64)(Q);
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
            let Y = pO.XmlNode.of(Z),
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
                        let V = pO.XmlNode.of(W.getMergedTraits().xmlName ?? W.getMemberName());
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
                        let F = pO.XmlNode.of(I ? Z.xmlName ?? A.getMemberName() : J.xmlName ?? "member");
                        this.writeSimpleInto(Y, D, F, K), H.addChildNode(F)
                    }
                };
            if (I) {
                for (let H of Q)
                    if (X || H != null) V(B, H)
            } else {
                let H = pO.XmlNode.of(Z.xmlName ?? A.getMemberName());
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
                    let M = pO.XmlNode.of(I, L),
                        [R, j] = this.getXmlnsAttribute(J, E);
                    if (j) M.addAttribute(R, j);
                    $.addChildNode(M);
                    let P = pO.XmlNode.of(V);
                    if (W.isListSchema()) this.writeList(W, N, P, E);
                    else if (W.isMapSchema()) this.writeMap(W, N, P, E, !0);
                    else if (W.isStructSchema()) P = this.writeStruct(W, N, E);
                    else this.writeSimpleInto(W, N, P, E);
                    $.addChildNode(P)
                };
            if (D) {
                for (let [$, L] of Object.entries(Q))
                    if (H || L != null) {
                        let N = pO.XmlNode.of(Y.xmlName ?? A.getMemberName());
                        z(N, $, L), B.addChildNode(N)
                    }
            } else {
                let $;
                if (!Z) {
                    if ($ = pO.XmlNode.of(Y.xmlName ?? A.getMemberName()), E) $.addAttribute(F, E);
                    B.addChildNode($)
                }
                for (let [L, N] of Object.entries(Q))
                    if (H || N != null) {
                        let M = pO.XmlNode.of("entry");
                        z(M, L, N), (Z ? B : $).addChildNode(M)
                    }
            }
        }
        writeSimple(A, Q) {
            if (Q === null) throw Error("@aws-sdk/core/protocols - (XML serializer) cannot write null value.");
            let B = fG.NormalizedSchema.of(A),
                G = null;
            if (Q && typeof Q === "object")
                if (B.isBlobSchema()) G = (this.serdeContext?.base64Encoder ?? o$A.toBase64)(Q);
                else if (B.isTimestampSchema() && Q instanceof Date) switch (oD.determineTimestampFormat(B, this.settings)) {
                case 5:
                    G = Q.toISOString().replace(".000Z", "Z");
                    break;
                case 6:
                    G = Sh.dateToUtcString(Q);
                    break;
                case 7:
                    G = String(Q.getTime() / 1000);
                    break;
                default:
                    console.warn("Missing timestamp format, using http date", Q), G = Sh.dateToUtcString(Q);
                    break
            } else if (B.isBigDecimalSchema() && Q) {
                if (Q instanceof qH.NumericValue) return Q.string;
                return String(Q)
            } else if (B.isMapSchema() || B.isListSchema()) throw Error("@aws-sdk/core/protocols - xml serializer, cannot call _write() on List/Map schema, call writeList or writeMap() instead.");
            else throw Error(`@aws-sdk/core/protocols - xml serializer, unhandled schema type for object value and schema: ${B.getName(!0)}`);
            if (B.isBooleanSchema() || B.isNumericSchema() || B.isBigIntegerSchema() || B.isBigDecimalSchema()) G = String(Q);
            if (B.isStringSchema())
                if (Q === void 0 && B.isIdempotencyToken()) G = qH.generateIdempotencyToken();
                else G = String(Q);
            if (G === null) throw Error(`Unhandled schema-value pair ${B.getName(!0)}=${Q}`);
            return G
        }
        writeSimpleInto(A, Q, B, G) {
            let Z = this.writeSimple(A, Q),
                Y = fG.NormalizedSchema.of(A),
                J = new pO.XmlText(Z),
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
    class fj1 extends Vl {
        settings;
        constructor(A) {
            super();
            this.settings = A
        }
        createSerializer() {
            let A = new bj1(this.settings);
            return A.setSerdeContext(this.serdeContext), A
        }
        createDeserializer() {
            let A = new ulA(this.settings);
            return A.setSerdeContext(this.serdeContext), A
        }
    }
    class xCQ extends oD.HttpBindingProtocol {
        codec;
        serializer;
        deserializer;
        mixin = new j7A;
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
            this.codec = new fj1(Q), this.serializer = new oD.HttpInterceptingShapeSerializer(this.codec.createSerializer(), Q), this.deserializer = new oD.HttpInterceptingShapeDeserializer(this.codec.createDeserializer(), Q)
        }
        getPayloadCodec() {
            return this.codec
        }
        getShapeId() {
            return "aws.protocols#restXml"
        }
        async serializeRequest(A, Q, B) {
            let G = await super.serializeRequest(A, Q, B),
                Z = fG.NormalizedSchema.of(A.input);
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
            let Y = SCQ(B, G) ?? "Unknown",
                {
                    errorSchema: J,
                    errorMetadata: X
                } = await this.mixin.getErrorSchemaOrThrowBaseException(Y, this.options.defaultNamespace, B, G, Z),
                I = fG.NormalizedSchema.of(J),
                W = G.Error?.message ?? G.Error?.Message ?? G.message ?? G.Message ?? "Unknown",
                V = new(fG.TypeRegistry.for(J[1]).getErrorCtor(J) ?? Error)(W);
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
    Ds4.AWSSDKSigV4Signer = er4;
    Ds4.AwsEc2QueryProtocol = TCQ;
    Ds4.AwsJson1_0Protocol = MCQ;
    Ds4.AwsJson1_1Protocol = RCQ;
    Ds4.AwsJsonRpcProtocol = glA;
    Ds4.AwsQueryProtocol = kj1;
    Ds4.AwsRestJsonProtocol = _CQ;
    Ds4.AwsRestXmlProtocol = xCQ;
    Ds4.AwsSdkSigV4ASigner = UCQ;
    Ds4.AwsSdkSigV4Signer = flA;
    Ds4.AwsSmithyRpcV2CborProtocol = NCQ;
    Ds4.JsonCodec = hlA;
    Ds4.JsonShapeDeserializer = yj1;
    Ds4.JsonShapeSerializer = vj1;
    Ds4.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS = As4;
    Ds4.NODE_SIGV4A_CONFIG_OPTIONS = Bs4;
    Ds4.XmlCodec = fj1;
    Ds4.XmlShapeDeserializer = ulA;
    Ds4.XmlShapeSerializer = bj1;
    Ds4._toBool = Xs4;
    Ds4._toNum = Is4;
    Ds4._toStr = Js4;
    Ds4.awsExpectUnion = Vs4;
    Ds4.emitWarningIfUnsupportedVersion = ar4;
    Ds4.getBearerTokenEnvKey = wCQ;
    Ds4.loadRestJsonErrorCode = xj1;
    Ds4.loadRestXmlErrorCode = SCQ;
    Ds4.parseJsonBody = Sj1;
    Ds4.parseJsonErrorBody = Ks4;
    Ds4.parseXmlBody = PCQ;
    Ds4.parseXmlErrorBody = Hs4;
    Ds4.resolveAWSSDKSigV4Config = Gs4;
    Ds4.resolveAwsSdkSigV4AConfig = Qs4;
    Ds4.resolveAwsSdkSigV4Config = qCQ;
    Ds4.setCredentialFeature = or4;
    Ds4.setFeature = rr4;
    Ds4.setTokenFeature = sr4;
    Ds4.state = _j1;
    Ds4.validateSigningProperties = Pj1
});
