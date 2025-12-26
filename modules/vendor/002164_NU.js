var NU = U((bFQ) => {
    var _d4 = iR1(),
        jd4 = (A, Q, B = (G) => G) => A,
        Td4 = (A) => {
            switch (A) {
                case "true":
                    return !0;
                case "false":
                    return !1;
                default:
                    throw Error(`Unable to parse boolean value "${A}"`)
            }
        },
        Pd4 = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "number") {
                if (A === 0 || A === 1) k$A.warn(FlA(`Expected boolean, got ${typeof A}: ${A}`));
                if (A === 0) return !1;
                if (A === 1) return !0
            }
            if (typeof A === "string") {
                let Q = A.toLowerCase();
                if (Q === "false" || Q === "true") k$A.warn(FlA(`Expected boolean, got ${typeof A}: ${A}`));
                if (Q === "false") return !1;
                if (Q === "true") return !0
            }
            if (typeof A === "boolean") return A;
            throw TypeError(`Expected boolean, got ${typeof A}: ${A}`)
        },
        y$A = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") {
                let Q = parseFloat(A);
                if (!Number.isNaN(Q)) {
                    if (String(Q) !== String(A)) k$A.warn(FlA(`Expected number but observed string: ${A}`));
                    return Q
                }
            }
            if (typeof A === "number") return A;
            throw TypeError(`Expected number, got ${typeof A}: ${A}`)
        },
        Sd4 = Math.ceil(340282346638528860000000000000000000000),
        DlA = (A) => {
            let Q = y$A(A);
            if (Q !== void 0 && !Number.isNaN(Q) && Q !== 1 / 0 && Q !== -1 / 0) {
                if (Math.abs(Q) > Sd4) throw TypeError(`Expected 32-bit float, got ${A}`)
            }
            return Q
        },
        v$A = (A) => {
            if (A === null || A === void 0) return;
            if (Number.isInteger(A) && !Number.isNaN(A)) return A;
            throw TypeError(`Expected integer, got ${typeof A}: ${A}`)
        },
        xd4 = v$A,
        aR1 = (A) => sR1(A, 32),
        oR1 = (A) => sR1(A, 16),
        rR1 = (A) => sR1(A, 8),
        sR1 = (A, Q) => {
            let B = v$A(A);
            if (B !== void 0 && yd4(B, Q) !== B) throw TypeError(`Expected ${Q}-bit integer, got ${A}`);
            return B
        },
        yd4 = (A, Q) => {
            switch (Q) {
                case 32:
                    return Int32Array.of(A)[0];
                case 16:
                    return Int16Array.of(A)[0];
                case 8:
                    return Int8Array.of(A)[0]
            }
        },
        vd4 = (A, Q) => {
            if (A === null || A === void 0) {
                if (Q) throw TypeError(`Expected a non-null value for ${Q}`);
                throw TypeError("Expected a non-null value")
            }
            return A
        },
        TFQ = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "object" && !Array.isArray(A)) return A;
            let Q = Array.isArray(A) ? "array" : typeof A;
            throw TypeError(`Expected object, got ${Q}: ${A}`)
        },
        kd4 = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") return A;
            if (["boolean", "number", "bigint"].includes(typeof A)) return k$A.warn(FlA(`Expected string, got ${typeof A}: ${A}`)), String(A);
            throw TypeError(`Expected string, got ${typeof A}: ${A}`)
        },
        bd4 = (A) => {
            if (A === null || A === void 0) return;
            let Q = TFQ(A),
                B = Object.entries(Q).filter(([, G]) => G != null).map(([G]) => G);
            if (B.length === 0) throw TypeError("Unions must have exactly one non-null member. None were found.");
            if (B.length > 1) throw TypeError(`Unions must have exactly one non-null member. Keys ${B} were not null.`);
            return Q
        },
        tR1 = (A) => {
            if (typeof A == "string") return y$A(U7A(A));
            return y$A(A)
        },
        fd4 = tR1,
        PFQ = (A) => {
            if (typeof A == "string") return DlA(U7A(A));
            return DlA(A)
        },
        hd4 = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
        U7A = (A) => {
            let Q = A.match(hd4);
            if (Q === null || Q[0].length !== A.length) throw TypeError("Expected real number, got implicit NaN");
            return parseFloat(A)
        },
        eR1 = (A) => {
            if (typeof A == "string") return SFQ(A);
            return y$A(A)
        },
        gd4 = eR1,
        ud4 = eR1,
        md4 = (A) => {
            if (typeof A == "string") return SFQ(A);
            return DlA(A)
        },
        SFQ = (A) => {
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
        },
        xFQ = (A) => {
            if (typeof A === "string") return v$A(U7A(A));
            return v$A(A)
        },
        dd4 = xFQ,
        pd4 = (A) => {
            if (typeof A === "string") return aR1(U7A(A));
            return aR1(A)
        },
        C7A = (A) => {
            if (typeof A === "string") return oR1(U7A(A));
            return oR1(A)
        },
        yFQ = (A) => {
            if (typeof A === "string") return rR1(U7A(A));
            return rR1(A)
        },
        FlA = (A) => {
            return String(TypeError(A).stack || A).split(`
`).slice(0, 5).filter((Q) => !Q.includes("stackTraceWarning")).join(`
`)
        },
        k$A = {
            warn: console.warn
        },
        cd4 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        A_1 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function ld4(A) {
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
        return `${cd4[G]}, ${I} ${A_1[B]} ${Q} ${W}:${K}:${V} GMT`
    }
    var id4 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/),
        nd4 = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw TypeError("RFC-3339 date-times must be expressed as strings");
            let Q = id4.exec(A);
            if (!Q) throw TypeError("Invalid RFC-3339 date-time value");
            let [B, G, Z, Y, J, X, I, W] = Q, K = C7A($7A(G)), V = Yy(Z, "month", 1, 12), H = Yy(Y, "day", 1, 31);
            return x$A(K, V, H, {
                hours: J,
                minutes: X,
                seconds: I,
                fractionalMilliseconds: W
            })
        },
        ad4 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/),
        od4 = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw TypeError("RFC-3339 date-times must be expressed as strings");
            let Q = ad4.exec(A);
            if (!Q) throw TypeError("Invalid RFC-3339 date-time value");
            let [B, G, Z, Y, J, X, I, W, K] = Q, V = C7A($7A(G)), H = Yy(Z, "month", 1, 12), D = Yy(Y, "day", 1, 31), F = x$A(V, H, D, {
                hours: J,
                minutes: X,
                seconds: I,
                fractionalMilliseconds: W
            });
            if (K.toUpperCase() != "Z") F.setTime(F.getTime() - Ip4(K));
            return F
        },
        rd4 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        sd4 = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        td4 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/),
        ed4 = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw TypeError("RFC-7231 date-times must be expressed as strings");
            let Q = rd4.exec(A);
            if (Q) {
                let [B, G, Z, Y, J, X, I, W] = Q;
                return x$A(C7A($7A(Y)), nR1(Z), Yy(G, "day", 1, 31), {
                    hours: J,
                    minutes: X,
                    seconds: I,
                    fractionalMilliseconds: W
                })
            }
            if (Q = sd4.exec(A), Q) {
                let [B, G, Z, Y, J, X, I, W] = Q;
                return Gp4(x$A(Qp4(Y), nR1(Z), Yy(G, "day", 1, 31), {
                    hours: J,
                    minutes: X,
                    seconds: I,
                    fractionalMilliseconds: W
                }))
            }
            if (Q = td4.exec(A), Q) {
                let [B, G, Z, Y, J, X, I, W] = Q;
                return x$A(C7A($7A(W)), nR1(G), Yy(Z.trimLeft(), "day", 1, 31), {
                    hours: Y,
                    minutes: J,
                    seconds: X,
                    fractionalMilliseconds: I
                })
            }
            throw TypeError("Invalid RFC-7231 date-time value")
        },
        Ap4 = (A) => {
            if (A === null || A === void 0) return;
            let Q;
            if (typeof A === "number") Q = A;
            else if (typeof A === "string") Q = tR1(A);
            else if (typeof A === "object" && A.tag === 1) Q = A.value;
            else throw TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
            if (Number.isNaN(Q) || Q === 1 / 0 || Q === -1 / 0) throw TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
            return new Date(Math.round(Q * 1000))
        },
        x$A = (A, Q, B, G) => {
            let Z = Q - 1;
            return Yp4(A, Z, B), new Date(Date.UTC(A, Z, B, Yy(G.hours, "hour", 0, 23), Yy(G.minutes, "minute", 0, 59), Yy(G.seconds, "seconds", 0, 60), Xp4(G.fractionalMilliseconds)))
        },
        Qp4 = (A) => {
            let Q = new Date().getUTCFullYear(),
                B = Math.floor(Q / 100) * 100 + C7A($7A(A));
            if (B < Q) return B + 100;
            return B
        },
        Bp4 = 1576800000000,
        Gp4 = (A) => {
            if (A.getTime() - new Date().getTime() > Bp4) return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
            return A
        },
        nR1 = (A) => {
            let Q = A_1.indexOf(A);
            if (Q < 0) throw TypeError(`Invalid month: ${A}`);
            return Q + 1
        },
        Zp4 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        Yp4 = (A, Q, B) => {
            let G = Zp4[Q];
            if (Q === 1 && Jp4(A)) G = 29;
            if (B > G) throw TypeError(`Invalid day for ${A_1[Q]} in ${A}: ${B}`)
        },
        Jp4 = (A) => {
            return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0)
        },
        Yy = (A, Q, B, G) => {
            let Z = yFQ($7A(A));
            if (Z < B || Z > G) throw TypeError(`${Q} must be between ${B} and ${G}, inclusive`);
            return Z
        },
        Xp4 = (A) => {
            if (A === null || A === void 0) return 0;
            return PFQ("0." + A) * 1000
        },
        Ip4 = (A) => {
            let Q = A[0],
                B = 1;
            if (Q == "+") B = 1;
            else if (Q == "-") B = -1;
            else throw TypeError(`Offset direction, ${Q}, must be "+" or "-"`);
            let G = Number(A.substring(1, 3)),
                Z = Number(A.substring(4, 6));
            return B * (G * 60 + Z) * 60 * 1000
        },
        $7A = (A) => {
            let Q = 0;
            while (Q < A.length - 1 && A.charAt(Q) === "0") Q++;
            if (Q === 0) return A;
            return A.slice(Q)
        },
        GAA = function(Q) {
            return Object.assign(new String(Q), {
                deserializeJSON() {
                    return JSON.parse(String(Q))
                },
                toString() {
                    return String(Q)
                },
                toJSON() {
                    return String(Q)
                }
            })
        };
    GAA.from = (A) => {
        if (A && typeof A === "object" && (A instanceof GAA || ("deserializeJSON" in A))) return A;
        else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) return GAA(String(A));
        return GAA(JSON.stringify(A))
    };
    GAA.fromObject = GAA.from;

    function Wp4(A) {
        if (A.includes(",") || A.includes('"')) A = `"${A.replace(/"/g,"\\\"")}"`;
        return A
    }
    var Q_1 = "(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)(?:[ne|u?r]?s?day)?",
        B_1 = "(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)",
        G_1 = "(\\d?\\d):(\\d{2}):(\\d{2})(?:\\.(\\d+))?",
        vFQ = "(\\d?\\d)",
        kFQ = "(\\d{4})",
        Kp4 = new RegExp(/^(\d{4})-(\d\d)-(\d\d)[tT](\d\d):(\d\d):(\d\d)(\.(\d+))?(([-+]\d\d:\d\d)|[zZ])$/),
        Vp4 = new RegExp(`^${Q_1}, ${vFQ} ${B_1} ${kFQ} ${G_1} GMT$`),
        Hp4 = new RegExp(`^${Q_1}, ${vFQ}-${B_1}-(\\d\\d) ${G_1} GMT$`),
        Dp4 = new RegExp(`^${Q_1} ${B_1} ( [1-9]|\\d\\d) ${G_1} ${kFQ}$`),
        Fp4 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        Ep4 = (A) => {
            if (A == null) return;
            let Q = NaN;
            if (typeof A === "number") Q = A;
            else if (typeof A === "string") {
                if (!/^-?\d*\.?\d+$/.test(A)) throw TypeError("parseEpochTimestamp - numeric string invalid.");
                Q = Number.parseFloat(A)
            } else if (typeof A === "object" && A.tag === 1) Q = A.value;
            if (isNaN(Q) || Math.abs(Q) === 1 / 0) throw TypeError("Epoch timestamps must be valid finite numbers.");
            return new Date(Math.round(Q * 1000))
        },
        zp4 = (A) => {
            if (A == null) return;
            if (typeof A !== "string") throw TypeError("RFC3339 timestamps must be strings");
            let Q = Kp4.exec(A);
            if (!Q) throw TypeError(`Invalid RFC3339 timestamp format ${A}`);
            let [, B, G, Z, Y, J, X, , I, W] = Q;
            Rh(G, 1, 12), Rh(Z, 1, 31), Rh(Y, 0, 23), Rh(J, 0, 59), Rh(X, 0, 60);
            let K = new Date(Date.UTC(Number(B), Number(G) - 1, Number(Z), Number(Y), Number(J), Number(X), Number(I) ? Math.round(parseFloat(`0.${I}`) * 1000) : 0));
            if (K.setUTCFullYear(Number(B)), W.toUpperCase() != "Z") {
                let [, V, H, D] = /([+-])(\d\d):(\d\d)/.exec(W) || [void 0, "+", 0, 0], F = V === "-" ? 1 : -1;
                K.setTime(K.getTime() + F * (Number(H) * 60 * 60 * 1000 + Number(D) * 60 * 1000))
            }
            return K
        },
        Cp4 = (A) => {
            if (A == null) return;
            if (typeof A !== "string") throw TypeError("RFC7231 timestamps must be strings.");
            let Q, B, G, Z, Y, J, X, I;
            if (I = Vp4.exec(A))[, Q, B, G, Z, Y, J, X] = I;
            else if (I = Hp4.exec(A))[, Q, B, G, Z, Y, J, X] = I, G = (Number(G) + 1900).toString();
            else if (I = Dp4.exec(A))[, B, Q, Z, Y, J, X, G] = I;
            if (G && J) {
                let W = Date.UTC(Number(G), Fp4.indexOf(B), Number(Q), Number(Z), Number(Y), Number(J), X ? Math.round(parseFloat(`0.${X}`) * 1000) : 0);
                Rh(Q, 1, 31), Rh(Z, 0, 23), Rh(Y, 0, 59), Rh(J, 0, 60);
                let K = new Date(W);
                return K.setUTCFullYear(Number(G)), K
            }
            throw TypeError(`Invalid RFC7231 date-time value ${A}.`)
        };

    function Rh(A, Q, B) {
        let G = Number(A);
        if (G < Q || G > B) throw Error(`Value ${G} out of range [${Q}, ${B}]`)
    }

    function $p4(A, Q, B) {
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
    var Up4 = (A) => {
            let Q = A.length,
                B = [],
                G = !1,
                Z = void 0,
                Y = 0;
            for (let J = 0; J < Q; ++J) {
                let X = A[J];
                switch (X) {
                    case '"':
                        if (Z !== "\\") G = !G;
                        break;
                    case ",":
                        if (!G) B.push(A.slice(Y, J)), Y = J + 1;
                        break
                }
                Z = X
            }
            return B.push(A.slice(Y)), B.map((J) => {
                J = J.trim();
                let X = J.length;
                if (X < 2) return J;
                if (J[0] === '"' && J[X - 1] === '"') J = J.slice(1, X - 1);
                return J.replace(/\\"/g, '"')
            })
        },
        jFQ = /^-?\d*(\.\d+)?$/;
    class ElA {
        string;
        type;
        constructor(A, Q) {
            if (this.string = A, this.type = Q, !jFQ.test(A)) throw Error('@smithy/core/serde - NumericValue must only contain [0-9], at most one decimal point ".", and an optional negation prefix "-".')
        }
        toString() {
            return this.string
        }
        static[Symbol.hasInstance](A) {
            if (!A || typeof A !== "object") return !1;
            let Q = A;
            return ElA.prototype.isPrototypeOf(A) || Q.type === "bigDecimal" && jFQ.test(Q.string)
        }
    }

    function wp4(A) {
        return new ElA(String(A), "bigDecimal")
    }
    Object.defineProperty(bFQ, "generateIdempotencyToken", {
        enumerable: !0,
        get: function() {
            return _d4.v4
        }
    });
    bFQ.LazyJsonString = GAA;
    bFQ.NumericValue = ElA;
    bFQ._parseEpochTimestamp = Ep4;
    bFQ._parseRfc3339DateTimeWithOffset = zp4;
    bFQ._parseRfc7231DateTime = Cp4;
    bFQ.copyDocumentWithTransform = jd4;
    bFQ.dateToUtcString = ld4;
    bFQ.expectBoolean = Pd4;
    bFQ.expectByte = rR1;
    bFQ.expectFloat32 = DlA;
    bFQ.expectInt = xd4;
    bFQ.expectInt32 = aR1;
    bFQ.expectLong = v$A;
    bFQ.expectNonNull = vd4;
    bFQ.expectNumber = y$A;
    bFQ.expectObject = TFQ;
    bFQ.expectShort = oR1;
    bFQ.expectString = kd4;
    bFQ.expectUnion = bd4;
    bFQ.handleFloat = gd4;
    bFQ.limitedParseDouble = eR1;
    bFQ.limitedParseFloat = ud4;
    bFQ.limitedParseFloat32 = md4;
    bFQ.logger = k$A;
    bFQ.nv = wp4;
    bFQ.parseBoolean = Td4;
    bFQ.parseEpochTimestamp = Ap4;
    bFQ.parseRfc3339DateTime = nd4;
    bFQ.parseRfc3339DateTimeWithOffset = od4;
    bFQ.parseRfc7231DateTime = ed4;
    bFQ.quoteHeader = Wp4;
    bFQ.splitEvery = $p4;
    bFQ.splitHeader = Up4;
    bFQ.strictParseByte = yFQ;
    bFQ.strictParseDouble = tR1;
    bFQ.strictParseFloat = fd4;
    bFQ.strictParseFloat32 = PFQ;
    bFQ.strictParseInt = dd4;
    bFQ.strictParseInt32 = pd4;
    bFQ.strictParseLong = xFQ;
    bFQ.strictParseShort = C7A
});
