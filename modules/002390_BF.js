var BF = U((KAG, zhQ) => {
    var {
        types: Sy,
        inspect: A78
    } = LA("node:util"), {
        markAsUncloneable: Q78
    } = LA("node:worker_threads"), {
        toUSVString: B78
    } = N3(), UB = {};
    UB.converters = {};
    UB.util = {};
    UB.errors = {};
    UB.errors.exception = function(A) {
        return TypeError(`${A.header}: ${A.message}`)
    };
    UB.errors.conversionFailed = function(A) {
        let Q = A.types.length === 1 ? "" : " one of",
            B = `${A.argument} could not be converted to${Q}: ${A.types.join(", ")}.`;
        return UB.errors.exception({
            header: A.prefix,
            message: B
        })
    };
    UB.errors.invalidArgument = function(A) {
        return UB.errors.exception({
            header: A.prefix,
            message: `"${A.value}" is an invalid ${A.type}.`
        })
    };
    UB.brandCheck = function(A, Q, B) {
        if (B?.strict !== !1) {
            if (!(A instanceof Q)) {
                let G = TypeError("Illegal invocation");
                throw G.code = "ERR_INVALID_THIS", G
            }
        } else if (A?.[Symbol.toStringTag] !== Q.prototype[Symbol.toStringTag]) {
            let G = TypeError("Illegal invocation");
            throw G.code = "ERR_INVALID_THIS", G
        }
    };
    UB.argumentLengthCheck = function({
        length: A
    }, Q, B) {
        if (A < Q) throw UB.errors.exception({
            message: `${Q} argument${Q!==1?"s":""} required, but${A?" only":""} ${A} found.`,
            header: B
        })
    };
    UB.illegalConstructor = function() {
        throw UB.errors.exception({
            header: "TypeError",
            message: "Illegal constructor"
        })
    };
    UB.util.Type = function(A) {
        switch (typeof A) {
            case "undefined":
                return "Undefined";
            case "boolean":
                return "Boolean";
            case "string":
                return "String";
            case "symbol":
                return "Symbol";
            case "number":
                return "Number";
            case "bigint":
                return "BigInt";
            case "function":
            case "object": {
                if (A === null) return "Null";
                return "Object"
            }
        }
    };
    UB.util.markAsUncloneable = Q78 || (() => {});
    UB.util.ConvertToInt = function(A, Q, B, G) {
        let Z, Y;
        if (Q === 64)
            if (Z = Math.pow(2, 53) - 1, B === "unsigned") Y = 0;
            else Y = Math.pow(-2, 53) + 1;
        else if (B === "unsigned") Y = 0, Z = Math.pow(2, Q) - 1;
        else Y = Math.pow(-2, Q) - 1, Z = Math.pow(2, Q - 1) - 1;
        let J = Number(A);
        if (J === 0) J = 0;
        if (G?.enforceRange === !0) {
            if (Number.isNaN(J) || J === Number.POSITIVE_INFINITY || J === Number.NEGATIVE_INFINITY) throw UB.errors.exception({
                header: "Integer conversion",
                message: `Could not convert ${UB.util.Stringify(A)} to an integer.`
            });
            if (J = UB.util.IntegerPart(J), J < Y || J > Z) throw UB.errors.exception({
                header: "Integer conversion",
                message: `Value must be between ${Y}-${Z}, got ${J}.`
            });
            return J
        }
        if (!Number.isNaN(J) && G?.clamp === !0) {
            if (J = Math.min(Math.max(J, Y), Z), Math.floor(J) % 2 === 0) J = Math.floor(J);
            else J = Math.ceil(J);
            return J
        }
        if (Number.isNaN(J) || J === 0 && Object.is(0, J) || J === Number.POSITIVE_INFINITY || J === Number.NEGATIVE_INFINITY) return 0;
        if (J = UB.util.IntegerPart(J), J = J % Math.pow(2, Q), B === "signed" && J >= Math.pow(2, Q) - 1) return J - Math.pow(2, Q);
        return J
    };
    UB.util.IntegerPart = function(A) {
        let Q = Math.floor(Math.abs(A));
        if (A < 0) return -1 * Q;
        return Q
    };
    UB.util.Stringify = function(A) {
        switch (UB.util.Type(A)) {
            case "Symbol":
                return `Symbol(${A.description})`;
            case "Object":
                return A78(A);
            case "String":
                return `"${A}"`;
            default:
                return `${A}`
        }
    };
    UB.sequenceConverter = function(A) {
        return (Q, B, G, Z) => {
            if (UB.util.Type(Q) !== "Object") throw UB.errors.exception({
                header: B,
                message: `${G} (${UB.util.Stringify(Q)}) is not iterable.`
            });
            let Y = typeof Z === "function" ? Z() : Q?.[Symbol.iterator]?.(),
                J = [],
                X = 0;
            if (Y === void 0 || typeof Y.next !== "function") throw UB.errors.exception({
                header: B,
                message: `${G} is not iterable.`
            });
            while (!0) {
                let {
                    done: I,
                    value: W
                } = Y.next();
                if (I) break;
                J.push(A(W, B, `${G}[${X++}]`))
            }
            return J
        }
    };
    UB.recordConverter = function(A, Q) {
        return (B, G, Z) => {
            if (UB.util.Type(B) !== "Object") throw UB.errors.exception({
                header: G,
                message: `${Z} ("${UB.util.Type(B)}") is not an Object.`
            });
            let Y = {};
            if (!Sy.isProxy(B)) {
                let X = [...Object.getOwnPropertyNames(B), ...Object.getOwnPropertySymbols(B)];
                for (let I of X) {
                    let W = A(I, G, Z),
                        K = Q(B[I], G, Z);
                    Y[W] = K
                }
                return Y
            }
            let J = Reflect.ownKeys(B);
            for (let X of J)
                if (Reflect.getOwnPropertyDescriptor(B, X)?.enumerable) {
                    let W = A(X, G, Z),
                        K = Q(B[X], G, Z);
                    Y[W] = K
                } return Y
        }
    };
    UB.interfaceConverter = function(A) {
        return (Q, B, G, Z) => {
            if (Z?.strict !== !1 && !(Q instanceof A)) throw UB.errors.exception({
                header: B,
                message: `Expected ${G} ("${UB.util.Stringify(Q)}") to be an instance of ${A.name}.`
            });
            return Q
        }
    };
    UB.dictionaryConverter = function(A) {
        return (Q, B, G) => {
            let Z = UB.util.Type(Q),
                Y = {};
            if (Z === "Null" || Z === "Undefined") return Y;
            else if (Z !== "Object") throw UB.errors.exception({
                header: B,
                message: `Expected ${Q} to be one of: Null, Undefined, Object.`
            });
            for (let J of A) {
                let {
                    key: X,
                    defaultValue: I,
                    required: W,
                    converter: K
                } = J;
                if (W === !0) {
                    if (!Object.hasOwn(Q, X)) throw UB.errors.exception({
                        header: B,
                        message: `Missing required key "${X}".`
                    })
                }
                let V = Q[X],
                    H = Object.hasOwn(J, "defaultValue");
                if (H && V !== null) V ??= I();
                if (W || H || V !== void 0) {
                    if (V = K(V, B, `${G}.${X}`), J.allowedValues && !J.allowedValues.includes(V)) throw UB.errors.exception({
                        header: B,
                        message: `${V} is not an accepted type. Expected one of ${J.allowedValues.join(", ")}.`
                    });
                    Y[X] = V
                }
            }
            return Y
        }
    };
    UB.nullableConverter = function(A) {
        return (Q, B, G) => {
            if (Q === null) return Q;
            return A(Q, B, G)
        }
    };
    UB.converters.DOMString = function(A, Q, B, G) {
        if (A === null && G?.legacyNullToEmptyString) return "";
        if (typeof A === "symbol") throw UB.errors.exception({
            header: Q,
            message: `${B} is a symbol, which cannot be converted to a DOMString.`
        });
        return String(A)
    };
    UB.converters.ByteString = function(A, Q, B) {
        let G = UB.converters.DOMString(A, Q, B);
        for (let Z = 0; Z < G.length; Z++)
            if (G.charCodeAt(Z) > 255) throw TypeError(`Cannot convert argument to a ByteString because the character at index ${Z} has a value of ${G.charCodeAt(Z)} which is greater than 255.`);
        return G
    };
    UB.converters.USVString = B78;
    UB.converters.boolean = function(A) {
        return Boolean(A)
    };
    UB.converters.any = function(A) {
        return A
    };
    UB.converters["long long"] = function(A, Q, B) {
        return UB.util.ConvertToInt(A, 64, "signed", void 0, Q, B)
    };
    UB.converters["unsigned long long"] = function(A, Q, B) {
        return UB.util.ConvertToInt(A, 64, "unsigned", void 0, Q, B)
    };
    UB.converters["unsigned long"] = function(A, Q, B) {
        return UB.util.ConvertToInt(A, 32, "unsigned", void 0, Q, B)
    };
    UB.converters["unsigned short"] = function(A, Q, B, G) {
        return UB.util.ConvertToInt(A, 16, "unsigned", G, Q, B)
    };
    UB.converters.ArrayBuffer = function(A, Q, B, G) {
        if (UB.util.Type(A) !== "Object" || !Sy.isAnyArrayBuffer(A)) throw UB.errors.conversionFailed({
            prefix: Q,
            argument: `${B} ("${UB.util.Stringify(A)}")`,
            types: ["ArrayBuffer"]
        });
        if (G?.allowShared === !1 && Sy.isSharedArrayBuffer(A)) throw UB.errors.exception({
            header: "ArrayBuffer",
            message: "SharedArrayBuffer is not allowed."
        });
        if (A.resizable || A.growable) throw UB.errors.exception({
            header: "ArrayBuffer",
            message: "Received a resizable ArrayBuffer."
        });
        return A
    };
    UB.converters.TypedArray = function(A, Q, B, G, Z) {
        if (UB.util.Type(A) !== "Object" || !Sy.isTypedArray(A) || A.constructor.name !== Q.name) throw UB.errors.conversionFailed({
            prefix: B,
            argument: `${G} ("${UB.util.Stringify(A)}")`,
            types: [Q.name]
        });
        if (Z?.allowShared === !1 && Sy.isSharedArrayBuffer(A.buffer)) throw UB.errors.exception({
            header: "ArrayBuffer",
            message: "SharedArrayBuffer is not allowed."
        });
        if (A.buffer.resizable || A.buffer.growable) throw UB.errors.exception({
            header: "ArrayBuffer",
            message: "Received a resizable ArrayBuffer."
        });
        return A
    };
    UB.converters.DataView = function(A, Q, B, G) {
        if (UB.util.Type(A) !== "Object" || !Sy.isDataView(A)) throw UB.errors.exception({
            header: Q,
            message: `${B} is not a DataView.`
        });
        if (G?.allowShared === !1 && Sy.isSharedArrayBuffer(A.buffer)) throw UB.errors.exception({
            header: "ArrayBuffer",
            message: "SharedArrayBuffer is not allowed."
        });
        if (A.buffer.resizable || A.buffer.growable) throw UB.errors.exception({
            header: "ArrayBuffer",
            message: "Received a resizable ArrayBuffer."
        });
        return A
    };
    UB.converters.BufferSource = function(A, Q, B, G) {
        if (Sy.isAnyArrayBuffer(A)) return UB.converters.ArrayBuffer(A, Q, B, {
            ...G,
            allowShared: !1
        });
        if (Sy.isTypedArray(A)) return UB.converters.TypedArray(A, A.constructor, Q, B, {
            ...G,
            allowShared: !1
        });
        if (Sy.isDataView(A)) return UB.converters.DataView(A, Q, B, {
            ...G,
            allowShared: !1
        });
        throw UB.errors.conversionFailed({
            prefix: Q,
            argument: `${B} ("${UB.util.Stringify(A)}")`,
            types: ["BufferSource"]
        })
    };
    UB.converters["sequence<ByteString>"] = UB.sequenceConverter(UB.converters.ByteString);
    UB.converters["sequence<sequence<ByteString>>"] = UB.sequenceConverter(UB.converters["sequence<ByteString>"]);
    UB.converters["record<ByteString, ByteString>"] = UB.recordConverter(UB.converters.ByteString, UB.converters.ByteString);
    zhQ.exports = {
        webidl: UB
    }
});
