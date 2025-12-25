var ZOB = U((lwG, GOB) => {
    var {
        defineProperty: T01,
        getOwnPropertyDescriptor: AJ3,
        getOwnPropertyNames: QJ3
    } = Object, BJ3 = Object.prototype.hasOwnProperty, rB = (A, Q) => T01(A, "name", {
        value: Q,
        configurable: !0
    }), GJ3 = (A, Q) => {
        for (var B in Q) T01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, ZJ3 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of QJ3(Q))
                if (!BJ3.call(A, Z) && Z !== B) T01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = AJ3(Q, Z)) || G.enumerable
                })
        }
        return A
    }, YJ3 = (A) => ZJ3(T01({}, "__esModule", {
        value: !0
    }), A), bLB = {};
    GJ3(bLB, {
        Client: () => XJ3,
        Command: () => mLB,
        LazyJsonString: () => GX3,
        NoOpLogger: () => JJ3,
        SENSITIVE_STRING: () => KJ3,
        ServiceException: () => lJ3,
        StringWrapper: () => jOA,
        _json: () => ko1,
        collectBody: () => IJ3,
        convertMap: () => ZX3,
        createAggregatedClient: () => VJ3,
        dateToUtcString: () => aLB,
        decorateServiceException: () => rLB,
        emitWarningIfUnsupportedVersion: () => oJ3,
        expectBoolean: () => DJ3,
        expectByte: () => vo1,
        expectFloat32: () => R01,
        expectInt: () => EJ3,
        expectInt32: () => xo1,
        expectLong: () => ROA,
        expectNonNull: () => CJ3,
        expectNumber: () => MOA,
        expectObject: () => pLB,
        expectShort: () => yo1,
        expectString: () => $J3,
        expectUnion: () => UJ3,
        extendedEncodeURIComponent: () => j01,
        getArrayIfSingleItem: () => BX3,
        getDefaultClientConfiguration: () => AX3,
        getDefaultExtensionConfiguration: () => tLB,
        getValueFromTextNode: () => eLB,
        handleFloat: () => NJ3,
        limitedParseDouble: () => ho1,
        limitedParseFloat: () => LJ3,
        limitedParseFloat32: () => OJ3,
        loadConfigsForDefaultMode: () => aJ3,
        logger: () => _OA,
        map: () => uo1,
        parseBoolean: () => HJ3,
        parseEpochTimestamp: () => bJ3,
        parseRfc3339DateTime: () => TJ3,
        parseRfc3339DateTimeWithOffset: () => SJ3,
        parseRfc7231DateTime: () => kJ3,
        resolveDefaultRuntimeConfig: () => QX3,
        resolvedPath: () => WX3,
        serializeFloat: () => KX3,
        splitEvery: () => BOB,
        strictParseByte: () => nLB,
        strictParseDouble: () => fo1,
        strictParseFloat: () => wJ3,
        strictParseFloat32: () => cLB,
        strictParseInt: () => MJ3,
        strictParseInt32: () => RJ3,
        strictParseLong: () => iLB,
        strictParseShort: () => xJA,
        take: () => YX3,
        throwDefaultError: () => sLB,
        withBaseException: () => iJ3
    });
    GOB.exports = YJ3(bLB);
    var fLB = class {
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    };
    rB(fLB, "NoOpLogger");
    var JJ3 = fLB,
        hLB = lNB(),
        gLB = class {
            constructor(Q) {
                this.middlewareStack = (0, hLB.constructStack)(), this.config = Q
            }
            send(Q, B, G) {
                let Z = typeof B !== "function" ? B : void 0,
                    Y = typeof B === "function" ? B : G,
                    J = Q.resolveMiddleware(this.middlewareStack, this.config, Z);
                if (Y) J(Q).then((X) => Y(null, X.output), (X) => Y(X)).catch(() => {});
                else return J(Q).then((X) => X.output)
            }
            destroy() {
                if (this.config.requestHandler.destroy) this.config.requestHandler.destroy()
            }
        };
    rB(gLB, "Client");
    var XJ3 = gLB,
        To1 = vLB(),
        IJ3 = rB(async (A = new Uint8Array, Q) => {
            if (A instanceof Uint8Array) return To1.Uint8ArrayBlobAdapter.mutate(A);
            if (!A) return To1.Uint8ArrayBlobAdapter.mutate(new Uint8Array);
            let B = Q.streamCollector(A);
            return To1.Uint8ArrayBlobAdapter.mutate(await B)
        }, "collectBody"),
        So1 = na1(),
        uLB = class {
            constructor() {
                this.middlewareStack = (0, hLB.constructStack)()
            }
            static classBuilder() {
                return new WJ3
            }
            resolveMiddlewareWithContext(Q, B, G, {
                middlewareFn: Z,
                clientName: Y,
                commandName: J,
                inputFilterSensitiveLog: X,
                outputFilterSensitiveLog: I,
                smithyContext: W,
                additionalContext: K,
                CommandCtor: V
            }) {
                for (let z of Z.bind(this)(V, Q, B, G)) this.middlewareStack.use(z);
                let H = Q.concat(this.middlewareStack),
                    {
                        logger: D
                    } = B,
                    F = {
                        logger: D,
                        clientName: Y,
                        commandName: J,
                        inputFilterSensitiveLog: X,
                        outputFilterSensitiveLog: I,
                        [So1.SMITHY_CONTEXT_KEY]: {
                            ...W
                        },
                        ...K
                    },
                    {
                        requestHandler: E
                    } = B;
                return H.resolve((z) => E.handle(z.request, G || {}), F)
            }
        };
    rB(uLB, "Command");
    var mLB = uLB,
        dLB = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (Q) => Q, this._outputFilterSensitiveLog = (Q) => Q, this._serializer = null, this._deserializer = null
            }
            init(Q) {
                this._init = Q
            }
            ep(Q) {
                return this._ep = Q, this
            }
            m(Q) {
                return this._middlewareFn = Q, this
            }
            s(Q, B, G = {}) {
                return this._smithyContext = {
                    service: Q,
                    operation: B,
                    ...G
                }, this
            }
            c(Q = {}) {
                return this._additionalContext = Q, this
            }
            n(Q, B) {
                return this._clientName = Q, this._commandName = B, this
            }
            f(Q = (G) => G, B = (G) => G) {
                return this._inputFilterSensitiveLog = Q, this._outputFilterSensitiveLog = B, this
            }
            ser(Q) {
                return this._serializer = Q, this
            }
            de(Q) {
                return this._deserializer = Q, this
            }
            build() {
                var Q;
                let B = this,
                    G;
                return G = (Q = class extends mLB {
                    constructor(...[Z]) {
                        super();
                        this.serialize = B._serializer, this.deserialize = B._deserializer, this.input = Z ?? {}, B._init(this)
                    }
                    static getEndpointParameterInstructions() {
                        return B._ep
                    }
                    resolveMiddleware(Z, Y, J) {
                        return this.resolveMiddlewareWithContext(Z, Y, J, {
                            CommandCtor: G,
                            middlewareFn: B._middlewareFn,
                            clientName: B._clientName,
                            commandName: B._commandName,
                            inputFilterSensitiveLog: B._inputFilterSensitiveLog,
                            outputFilterSensitiveLog: B._outputFilterSensitiveLog,
                            smithyContext: B._smithyContext,
                            additionalContext: B._additionalContext
                        })
                    }
                }, rB(Q, "CommandRef"), Q)
            }
        };
    rB(dLB, "ClassBuilder");
    var WJ3 = dLB,
        KJ3 = "***SensitiveInformation***",
        VJ3 = rB((A, Q) => {
            for (let B of Object.keys(A)) {
                let G = A[B],
                    Z = rB(async function(J, X, I) {
                        let W = new G(J);
                        if (typeof X === "function") this.send(W, X);
                        else if (typeof I === "function") {
                            if (typeof X !== "object") throw Error(`Expected http options but got ${typeof X}`);
                            this.send(W, X || {}, I)
                        } else return this.send(W, X)
                    }, "methodImpl"),
                    Y = (B[0].toLowerCase() + B.slice(1)).replace(/Command$/, "");
                Q.prototype[Y] = Z
            }
        }, "createAggregatedClient"),
        HJ3 = rB((A) => {
            switch (A) {
                case "true":
                    return !0;
                case "false":
                    return !1;
                default:
                    throw Error(`Unable to parse boolean value "${A}"`)
            }
        }, "parseBoolean"),
        DJ3 = rB((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "number") {
                if (A === 0 || A === 1) _OA.warn(_01(`Expected boolean, got ${typeof A}: ${A}`));
                if (A === 0) return !1;
                if (A === 1) return !0
            }
            if (typeof A === "string") {
                let Q = A.toLowerCase();
                if (Q === "false" || Q === "true") _OA.warn(_01(`Expected boolean, got ${typeof A}: ${A}`));
                if (Q === "false") return !1;
                if (Q === "true") return !0
            }
            if (typeof A === "boolean") return A;
            throw TypeError(`Expected boolean, got ${typeof A}: ${A}`)
        }, "expectBoolean"),
        MOA = rB((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") {
                let Q = parseFloat(A);
                if (!Number.isNaN(Q)) {
                    if (String(Q) !== String(A)) _OA.warn(_01(`Expected number but observed string: ${A}`));
                    return Q
                }
            }
            if (typeof A === "number") return A;
            throw TypeError(`Expected number, got ${typeof A}: ${A}`)
        }, "expectNumber"),
        FJ3 = Math.ceil(340282346638528860000000000000000000000),
        R01 = rB((A) => {
            let Q = MOA(A);
            if (Q !== void 0 && !Number.isNaN(Q) && Q !== 1 / 0 && Q !== -1 / 0) {
                if (Math.abs(Q) > FJ3) throw TypeError(`Expected 32-bit float, got ${A}`)
            }
            return Q
        }, "expectFloat32"),
        ROA = rB((A) => {
            if (A === null || A === void 0) return;
            if (Number.isInteger(A) && !Number.isNaN(A)) return A;
            throw TypeError(`Expected integer, got ${typeof A}: ${A}`)
        }, "expectLong"),
        EJ3 = ROA,
        xo1 = rB((A) => bo1(A, 32), "expectInt32"),
        yo1 = rB((A) => bo1(A, 16), "expectShort"),
        vo1 = rB((A) => bo1(A, 8), "expectByte"),
        bo1 = rB((A, Q) => {
            let B = ROA(A);
            if (B !== void 0 && zJ3(B, Q) !== B) throw TypeError(`Expected ${Q}-bit integer, got ${A}`);
            return B
        }, "expectSizedInt"),
        zJ3 = rB((A, Q) => {
            switch (Q) {
                case 32:
                    return Int32Array.of(A)[0];
                case 16:
                    return Int16Array.of(A)[0];
                case 8:
                    return Int8Array.of(A)[0]
            }
        }, "castInt"),
        CJ3 = rB((A, Q) => {
            if (A === null || A === void 0) {
                if (Q) throw TypeError(`Expected a non-null value for ${Q}`);
                throw TypeError("Expected a non-null value")
            }
            return A
        }, "expectNonNull"),
        pLB = rB((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "object" && !Array.isArray(A)) return A;
            let Q = Array.isArray(A) ? "array" : typeof A;
            throw TypeError(`Expected object, got ${Q}: ${A}`)
        }, "expectObject"),
        $J3 = rB((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") return A;
            if (["boolean", "number", "bigint"].includes(typeof A)) return _OA.warn(_01(`Expected string, got ${typeof A}: ${A}`)), String(A);
            throw TypeError(`Expected string, got ${typeof A}: ${A}`)
        }, "expectString"),
        UJ3 = rB((A) => {
            if (A === null || A === void 0) return;
            let Q = pLB(A),
                B = Object.entries(Q).filter(([, G]) => G != null).map(([G]) => G);
            if (B.length === 0) throw TypeError("Unions must have exactly one non-null member. None were found.");
            if (B.length > 1) throw TypeError(`Unions must have exactly one non-null member. Keys ${B} were not null.`);
            return Q
        }, "expectUnion"),
        fo1 = rB((A) => {
            if (typeof A == "string") return MOA(vJA(A));
            return MOA(A)
        }, "strictParseDouble"),
        wJ3 = fo1,
        cLB = rB((A) => {
            if (typeof A == "string") return R01(vJA(A));
            return R01(A)
        }, "strictParseFloat32"),
        qJ3 = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
        vJA = rB((A) => {
            let Q = A.match(qJ3);
            if (Q === null || Q[0].length !== A.length) throw TypeError("Expected real number, got implicit NaN");
            return parseFloat(A)
        }, "parseNumber"),
        ho1 = rB((A) => {
            if (typeof A == "string") return lLB(A);
            return MOA(A)
        }, "limitedParseDouble"),
        NJ3 = ho1,
        LJ3 = ho1,
        OJ3 = rB((A) => {
            if (typeof A == "string") return lLB(A);
            return R01(A)
        }, "limitedParseFloat32"),
        lLB = rB((A) => {
            switch (A) {
                case "NaN":
                    return NaN;
                case "Infinity":
                    return 1 / 0;
                case "-Infinity":
                    return -1 / 0;
                default:
                    throw Error(`Unable to parse float value: ${A}`)
            }
        }, "parseFloatString"),
        iLB = rB((A) => {
            if (typeof A === "string") return ROA(vJA(A));
            return ROA(A)
        }, "strictParseLong"),
        MJ3 = iLB,
        RJ3 = rB((A) => {
            if (typeof A === "string") return xo1(vJA(A));
            return xo1(A)
        }, "strictParseInt32"),
        xJA = rB((A) => {
            if (typeof A === "string") return yo1(vJA(A));
            return yo1(A)
        }, "strictParseShort"),
        nLB = rB((A) => {
            if (typeof A === "string") return vo1(vJA(A));
            return vo1(A)
        }, "strictParseByte"),
        _01 = rB((A) => {
            return String(TypeError(A).stack || A).split(`
`).slice(0, 5).filter((Q) => !Q.includes("stackTraceWarning")).join(`
`)
        }, "stackTraceWarning"),
        _OA = {
            warn: console.warn
        },
        _J3 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        go1 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function aLB(A) {
        let Q = A.getUTCFullYear(),
            B = A.getUTCMonth(),
            G = A.getUTCDay(),
            Z = A.getUTCDate(),
            Y = A.getUTCHours(),
            J = A.getUTCMinutes(),
            X = A.getUTCSeconds(),
            I = Z < 10 ? `0${Z}` : `${Z}`,
            W = Y < 10 ? `0${Y}` : `${Y}`,
            K = J < 10 ? `0${J}` : `${J}`,
            V = X < 10 ? `0${X}` : `${X}`;
        return `${_J3[G]}, ${I} ${go1[B]} ${Q} ${W}:${K}:${V} GMT`
    }
    rB(aLB, "dateToUtcString");
    var jJ3 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/),
        TJ3 = rB((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw TypeError("RFC-3339 date-times must be expressed as strings");
            let Q = jJ3.exec(A);
            if (!Q) throw TypeError("Invalid RFC-3339 date-time value");
            let [B, G, Z, Y, J, X, I, W] = Q, K = xJA(yJA(G)), V = Tv(Z, "month", 1, 12), H = Tv(Y, "day", 1, 31);
            return OOA(K, V, H, {
                hours: J,
                minutes: X,
                seconds: I,
                fractionalMilliseconds: W
            })
        }, "parseRfc3339DateTime"),
        PJ3 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/),
        SJ3 = rB((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw TypeError("RFC-3339 date-times must be expressed as strings");
            let Q = PJ3.exec(A);
            if (!Q) throw TypeError("Invalid RFC-3339 date-time value");
            let [B, G, Z, Y, J, X, I, W, K] = Q, V = xJA(yJA(G)), H = Tv(Z, "month", 1, 12), D = Tv(Y, "day", 1, 31), F = OOA(V, H, D, {
                hours: J,
                minutes: X,
                seconds: I,
                fractionalMilliseconds: W
            });
            if (K.toUpperCase() != "Z") F.setTime(F.getTime() - cJ3(K));
            return F
        }, "parseRfc3339DateTimeWithOffset"),
        xJ3 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        yJ3 = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        vJ3 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/),
        kJ3 = rB((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw TypeError("RFC-7231 date-times must be expressed as strings");
            let Q = xJ3.exec(A);
            if (Q) {
                let [B, G, Z, Y, J, X, I, W] = Q;
                return OOA(xJA(yJA(Y)), Po1(Z), Tv(G, "day", 1, 31), {
                    hours: J,
                    minutes: X,
                    seconds: I,
                    fractionalMilliseconds: W
                })
            }
            if (Q = yJ3.exec(A), Q) {
                let [B, G, Z, Y, J, X, I, W] = Q;
                return gJ3(OOA(fJ3(Y), Po1(Z), Tv(G, "day", 1, 31), {
                    hours: J,
                    minutes: X,
                    seconds: I,
                    fractionalMilliseconds: W
                }))
            }
            if (Q = vJ3.exec(A), Q) {
                let [B, G, Z, Y, J, X, I, W] = Q;
                return OOA(xJA(yJA(W)), Po1(G), Tv(Z.trimLeft(), "day", 1, 31), {
                    hours: Y,
                    minutes: J,
                    seconds: X,
                    fractionalMilliseconds: I
                })
            }
            throw TypeError("Invalid RFC-7231 date-time value")
        }, "parseRfc7231DateTime"),
        bJ3 = rB((A) => {
            if (A === null || A === void 0) return;
            let Q;
            if (typeof A === "number") Q = A;
            else if (typeof A === "string") Q = fo1(A);
            else throw TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
            if (Number.isNaN(Q) || Q === 1 / 0 || Q === -1 / 0) throw TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
            return new Date(Math.round(Q * 1000))
        }, "parseEpochTimestamp"),
        OOA = rB((A, Q, B, G) => {
            let Z = Q - 1;
            return mJ3(A, Z, B), new Date(Date.UTC(A, Z, B, Tv(G.hours, "hour", 0, 23), Tv(G.minutes, "minute", 0, 59), Tv(G.seconds, "seconds", 0, 60), pJ3(G.fractionalMilliseconds)))
        }, "buildDate"),
        fJ3 = rB((A) => {
            let Q = new Date().getUTCFullYear(),
                B = Math.floor(Q / 100) * 100 + xJA(yJA(A));
            if (B < Q) return B + 100;
            return B
        }, "parseTwoDigitYear"),
        hJ3 = 1576800000000,
        gJ3 = rB((A) => {
            if (A.getTime() - new Date().getTime() > hJ3) return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
            return A
        }, "adjustRfc850Year"),
        Po1 = rB((A) => {
            let Q = go1.indexOf(A);
            if (Q < 0) throw TypeError(`Invalid month: ${A}`);
            return Q + 1
        }, "parseMonthByShortName"),
        uJ3 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        mJ3 = rB((A, Q, B) => {
            let G = uJ3[Q];
            if (Q === 1 && dJ3(A)) G = 29;
            if (B > G) throw TypeError(`Invalid day for ${go1[Q]} in ${A}: ${B}`)
        }, "validateDayOfMonth"),
        dJ3 = rB((A) => {
            return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0)
        }, "isLeapYear"),
        Tv = rB((A, Q, B, G) => {
            let Z = nLB(yJA(A));
            if (Z < B || Z > G) throw TypeError(`${Q} must be between ${B} and ${G}, inclusive`);
            return Z
        }, "parseDateValue"),
        pJ3 = rB((A) => {
            if (A === null || A === void 0) return 0;
            return cLB("0." + A) * 1000
        }, "parseMilliseconds"),
        cJ3 = rB((A) => {
            let Q = A[0],
                B = 1;
            if (Q == "+") B = 1;
            else if (Q == "-") B = -1;
            else throw TypeError(`Offset direction, ${Q}, must be "+" or "-"`);
            let G = Number(A.substring(1, 3)),
                Z = Number(A.substring(4, 6));
            return B * (G * 60 + Z) * 60 * 1000
        }, "parseOffsetToMilliseconds"),
        yJA = rB((A) => {
            let Q = 0;
            while (Q < A.length - 1 && A.charAt(Q) === "0") Q++;
            if (Q === 0) return A;
            return A.slice(Q)
        }, "stripLeadingZeroes"),
        oLB = class A extends Error {
            constructor(Q) {
                super(Q.message);
                Object.setPrototypeOf(this, A.prototype), this.name = Q.name, this.$fault = Q.$fault, this.$metadata = Q.$metadata
            }
        };
    rB(oLB, "ServiceException");
    var lJ3 = oLB,
        rLB = rB((A, Q = {}) => {
            Object.entries(Q).filter(([, G]) => G !== void 0).forEach(([G, Z]) => {
                if (A[G] == null || A[G] === "") A[G] = Z
            });
            let B = A.message || A.Message || "UnknownError";
            return A.message = B, delete A.Message, A
        }, "decorateServiceException"),
        sLB = rB(({
            output: A,
            parsedBody: Q,
            exceptionCtor: B,
            errorCode: G
        }) => {
            let Z = nJ3(A),
                Y = Z.httpStatusCode ? Z.httpStatusCode + "" : void 0,
                J = new B({
                    name: (Q == null ? void 0 : Q.code) || (Q == null ? void 0 : Q.Code) || G || Y || "UnknownError",
                    $fault: "client",
                    $metadata: Z
                });
            throw rLB(J, Q)
        }, "throwDefaultError"),
        iJ3 = rB((A) => {
            return ({
                output: Q,
                parsedBody: B,
                errorCode: G
            }) => {
                sLB({
                    output: Q,
                    parsedBody: B,
                    exceptionCtor: A,
                    errorCode: G
                })
            }
        }, "withBaseException"),
        nJ3 = rB((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        aJ3 = rB((A) => {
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
        }, "loadConfigsForDefaultMode"),
        kLB = !1,
        oJ3 = rB((A) => {
            if (A && !kLB && parseInt(A.substring(1, A.indexOf("."))) < 14) kLB = !0
        }, "emitWarningIfUnsupportedVersion"),
        rJ3 = rB((A) => {
            let Q = [];
            for (let B in So1.AlgorithmId) {
                let G = So1.AlgorithmId[B];
                if (A[G] === void 0) continue;
                Q.push({
                    algorithmId: () => G,
                    checksumConstructor: () => A[G]
                })
            }
            return {
                _checksumAlgorithms: Q,
                addChecksumAlgorithm(B) {
                    this._checksumAlgorithms.push(B)
                },
                checksumAlgorithms() {
                    return this._checksumAlgorithms
                }
            }
        }, "getChecksumConfiguration"),
        sJ3 = rB((A) => {
            let Q = {};
            return A.checksumAlgorithms().forEach((B) => {
                Q[B.algorithmId()] = B.checksumConstructor()
            }), Q
        }, "resolveChecksumRuntimeConfig"),
        tJ3 = rB((A) => {
            let Q = A.retryStrategy;
            return {
                setRetryStrategy(B) {
                    Q = B
                },
                retryStrategy() {
                    return Q
                }
            }
        }, "getRetryConfiguration"),
        eJ3 = rB((A) => {
            let Q = {};
            return Q.retryStrategy = A.retryStrategy(), Q
        }, "resolveRetryRuntimeConfig"),
        tLB = rB((A) => {
            return {
                ...rJ3(A),
                ...tJ3(A)
            }
        }, "getDefaultExtensionConfiguration"),
        AX3 = tLB,
        QX3 = rB((A) => {
            return {
                ...sJ3(A),
                ...eJ3(A)
            }
        }, "resolveDefaultRuntimeConfig");

    function j01(A) {
        return encodeURIComponent(A).replace(/[!'()*]/g, function(Q) {
            return "%" + Q.charCodeAt(0).toString(16).toUpperCase()
        })
    }
    rB(j01, "extendedEncodeURIComponent");
    var BX3 = rB((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        eLB = rB((A) => {
            for (let B in A)
                if (A.hasOwnProperty(B) && A[B]["#text"] !== void 0) A[B] = A[B]["#text"];
                else if (typeof A[B] === "object" && A[B] !== null) A[B] = eLB(A[B]);
            return A
        }, "getValueFromTextNode"),
        jOA = rB(function() {
            let A = Object.getPrototypeOf(this).constructor,
                B = new(Function.bind.apply(String, [null, ...arguments]));
            return Object.setPrototypeOf(B, A.prototype), B
        }, "StringWrapper");
    jOA.prototype = Object.create(String.prototype, {
        constructor: {
            value: jOA,
            enumerable: !1,
            writable: !0,
            configurable: !0
        }
    });
    Object.setPrototypeOf(jOA, String);
    var AOB = class A extends jOA {
        deserializeJSON() {
            return JSON.parse(super.toString())
        }
        toJSON() {
            return super.toString()
        }
        static fromObject(Q) {
            if (Q instanceof A) return Q;
            else if (Q instanceof String || typeof Q === "string") return new A(Q);
            return new A(JSON.stringify(Q))
        }
    };
    rB(AOB, "LazyJsonString");
    var GX3 = AOB;

    function uo1(A, Q, B) {
        let G, Z, Y;
        if (typeof Q > "u" && typeof B > "u") G = {}, Y = A;
        else if (G = A, typeof Q === "function") return Z = Q, Y = B, JX3(G, Z, Y);
        else Y = Q;
        for (let J of Object.keys(Y)) {
            if (!Array.isArray(Y[J])) {
                G[J] = Y[J];
                continue
            }
            QOB(G, null, Y, J)
        }
        return G
    }
    rB(uo1, "map");
    var ZX3 = rB((A) => {
            let Q = {};
            for (let [B, G] of Object.entries(A || {})) Q[B] = [, G];
            return Q
        }, "convertMap"),
        YX3 = rB((A, Q) => {
            let B = {};
            for (let G in Q) QOB(B, A, Q, G);
            return B
        }, "take"),
        JX3 = rB((A, Q, B) => {
            return uo1(A, Object.entries(B).reduce((G, [Z, Y]) => {
                if (Array.isArray(Y)) G[Z] = Y;
                else if (typeof Y === "function") G[Z] = [Q, Y()];
                else G[Z] = [Q, Y];
                return G
            }, {}))
        }, "mapWithFilter"),
        QOB = rB((A, Q, B, G) => {
            if (Q !== null) {
                let J = B[G];
                if (typeof J === "function") J = [, J];
                let [X = XX3, I = IX3, W = G] = J;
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
        }, "applyInstruction"),
        XX3 = rB((A) => A != null, "nonNullish"),
        IX3 = rB((A) => A, "pass"),
        WX3 = rB((A, Q, B, G, Z, Y) => {
            if (Q != null && Q[B] !== void 0) {
                let J = G();
                if (J.length <= 0) throw Error("Empty value provided for input HTTP label: " + B + ".");
                A = A.replace(Z, Y ? J.split("/").map((X) => j01(X)).join("/") : j01(J))
            } else throw Error("No value provided for input HTTP label: " + B + ".");
            return A
        }, "resolvedPath"),
        KX3 = rB((A) => {
            if (A !== A) return "NaN";
            switch (A) {
                case 1 / 0:
                    return "Infinity";
                case -1 / 0:
                    return "-Infinity";
                default:
                    return A
            }
        }, "serializeFloat"),
        ko1 = rB((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((Q) => Q != null).map(ko1);
            if (typeof A === "object") {
                let Q = {};
                for (let B of Object.keys(A)) {
                    if (A[B] == null) continue;
                    Q[B] = ko1(A[B])
                }
                return Q
            }
            return A
        }, "_json");

    function BOB(A, Q, B) {
        if (B <= 0 || !Number.isInteger(B)) throw Error("Invalid number of delimiters (" + B + ") for splitEvery.");
        let G = A.split(Q);
        if (B === 1) return G;
        let Z = [],
            Y = "";
        for (let J = 0; J < G.length; J++) {
            if (Y === "") Y = G[J];
            else Y += Q + G[J];
            if ((J + 1) % B === 0) Z.push(Y), Y = ""
        }
        if (Y !== "") Z.push(Y);
        return Z
    }
    rB(BOB, "splitEvery")
});
