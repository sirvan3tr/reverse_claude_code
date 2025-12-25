var S91 = O(() => {
    IIA();
    j91();
    e4();
    TX = E0("$ZodCheck", (A, Q) => {
        var B;
        A._zod ?? (A._zod = {}), A._zod.def = Q, (B = A._zod).onattach ?? (B.onattach = [])
    }), fdB = {
        number: "number",
        bigint: "bigint",
        object: "date"
    }, T91 = E0("$ZodCheckLessThan", (A, Q) => {
        TX.init(A, Q);
        let B = fdB[typeof Q.value];
        A._zod.onattach.push((G) => {
            let Z = G._zod.bag,
                Y = (Q.inclusive ? Z.maximum : Z.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
            if (Q.value < Y)
                if (Q.inclusive) Z.maximum = Q.value;
                else Z.exclusiveMaximum = Q.value
        }), A._zod.check = (G) => {
            if (Q.inclusive ? G.value <= Q.value : G.value < Q.value) return;
            G.issues.push({
                origin: B,
                code: "too_big",
                maximum: Q.value,
                input: G.value,
                inclusive: Q.inclusive,
                inst: A,
                continue: !Q.abort
            })
        }
    }), P91 = E0("$ZodCheckGreaterThan", (A, Q) => {
        TX.init(A, Q);
        let B = fdB[typeof Q.value];
        A._zod.onattach.push((G) => {
            let Z = G._zod.bag,
                Y = (Q.inclusive ? Z.minimum : Z.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
            if (Q.value > Y)
                if (Q.inclusive) Z.minimum = Q.value;
                else Z.exclusiveMinimum = Q.value
        }), A._zod.check = (G) => {
            if (Q.inclusive ? G.value >= Q.value : G.value > Q.value) return;
            G.issues.push({
                origin: B,
                code: "too_small",
                minimum: Q.value,
                input: G.value,
                inclusive: Q.inclusive,
                inst: A,
                continue: !Q.abort
            })
        }
    }), eQ0 = E0("$ZodCheckMultipleOf", (A, Q) => {
        TX.init(A, Q), A._zod.onattach.push((B) => {
            var G;
            (G = B._zod.bag).multipleOf ?? (G.multipleOf = Q.value)
        }), A._zod.check = (B) => {
            if (typeof B.value !== typeof Q.value) throw Error("Cannot mix number and bigint in multiple_of check.");
            if (typeof B.value === "bigint" ? B.value % Q.value === BigInt(0) : DQ0(B.value, Q.value) === 0) return;
            B.issues.push({
                origin: typeof B.value,
                code: "not_multiple_of",
                divisor: Q.value,
                input: B.value,
                inst: A,
                continue: !Q.abort
            })
        }
    }), AB0 = E0("$ZodCheckNumberFormat", (A, Q) => {
        TX.init(A, Q), Q.format = Q.format || "float64";
        let B = Q.format?.includes("int"),
            G = B ? "int" : "number",
            [Z, Y] = $Q0[Q.format];
        A._zod.onattach.push((J) => {
            let X = J._zod.bag;
            if (X.format = Q.format, X.minimum = Z, X.maximum = Y, B) X.pattern = iQ0
        }), A._zod.check = (J) => {
            let X = J.value;
            if (B) {
                if (!Number.isInteger(X)) {
                    J.issues.push({
                        expected: G,
                        format: Q.format,
                        code: "invalid_type",
                        input: X,
                        inst: A
                    });
                    return
                }
                if (!Number.isSafeInteger(X)) {
                    if (X > 0) J.issues.push({
                        input: X,
                        code: "too_big",
                        maximum: Number.MAX_SAFE_INTEGER,
                        note: "Integers must be within the safe integer range.",
                        inst: A,
                        origin: G,
                        continue: !Q.abort
                    });
                    else J.issues.push({
                        input: X,
                        code: "too_small",
                        minimum: Number.MIN_SAFE_INTEGER,
                        note: "Integers must be within the safe integer range.",
                        inst: A,
                        origin: G,
                        continue: !Q.abort
                    });
                    return
                }
            }
            if (X < Z) J.issues.push({
                origin: "number",
                input: X,
                code: "too_small",
                minimum: Z,
                inclusive: !0,
                inst: A,
                continue: !Q.abort
            });
            if (X > Y) J.issues.push({
                origin: "number",
                input: X,
                code: "too_big",
                maximum: Y,
                inst: A
            })
        }
    }), QB0 = E0("$ZodCheckBigIntFormat", (A, Q) => {
        TX.init(A, Q);
        let [B, G] = UQ0[Q.format];
        A._zod.onattach.push((Z) => {
            let Y = Z._zod.bag;
            Y.format = Q.format, Y.minimum = B, Y.maximum = G
        }), A._zod.check = (Z) => {
            let Y = Z.value;
            if (Y < B) Z.issues.push({
                origin: "bigint",
                input: Y,
                code: "too_small",
                minimum: B,
                inclusive: !0,
                inst: A,
                continue: !Q.abort
            });
            if (Y > G) Z.issues.push({
                origin: "bigint",
                input: Y,
                code: "too_big",
                maximum: G,
                inst: A
            })
        }
    }), BB0 = E0("$ZodCheckMaxSize", (A, Q) => {
        TX.init(A, Q), A._zod.when = (B) => {
            let G = B.value;
            return !Ka(G) && G.size !== void 0
        }, A._zod.onattach.push((B) => {
            let G = B._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
            if (Q.maximum < G) B._zod.bag.maximum = Q.maximum
        }), A._zod.check = (B) => {
            let G = B.value;
            if (G.size <= Q.maximum) return;
            B.issues.push({
                origin: O_A(G),
                code: "too_big",
                maximum: Q.maximum,
                input: G,
                inst: A,
                continue: !Q.abort
            })
        }
    }), GB0 = E0("$ZodCheckMinSize", (A, Q) => {
        TX.init(A, Q), A._zod.when = (B) => {
            let G = B.value;
            return !Ka(G) && G.size !== void 0
        }, A._zod.onattach.push((B) => {
            let G = B._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
            if (Q.minimum > G) B._zod.bag.minimum = Q.minimum
        }), A._zod.check = (B) => {
            let G = B.value;
            if (G.size >= Q.minimum) return;
            B.issues.push({
                origin: O_A(G),
                code: "too_small",
                minimum: Q.minimum,
                input: G,
                inst: A,
                continue: !Q.abort
            })
        }
    }), ZB0 = E0("$ZodCheckSizeEquals", (A, Q) => {
        TX.init(A, Q), A._zod.when = (B) => {
            let G = B.value;
            return !Ka(G) && G.size !== void 0
        }, A._zod.onattach.push((B) => {
            let G = B._zod.bag;
            G.minimum = Q.size, G.maximum = Q.size, G.size = Q.size
        }), A._zod.check = (B) => {
            let G = B.value,
                Z = G.size;
            if (Z === Q.size) return;
            let Y = Z > Q.size;
            B.issues.push({
                origin: O_A(G),
                ...Y ? {
                    code: "too_big",
                    maximum: Q.size
                } : {
                    code: "too_small",
                    minimum: Q.size
                },
                inclusive: !0,
                exact: !0,
                input: B.value,
                inst: A,
                continue: !Q.abort
            })
        }
    }), YB0 = E0("$ZodCheckMaxLength", (A, Q) => {
        TX.init(A, Q), A._zod.when = (B) => {
            let G = B.value;
            return !Ka(G) && G.length !== void 0
        }, A._zod.onattach.push((B) => {
            let G = B._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
            if (Q.maximum < G) B._zod.bag.maximum = Q.maximum
        }), A._zod.check = (B) => {
            let G = B.value;
            if (G.length <= Q.maximum) return;
            let Y = M_A(G);
            B.issues.push({
                origin: Y,
                code: "too_big",
                maximum: Q.maximum,
                inclusive: !0,
                input: G,
                inst: A,
                continue: !Q.abort
            })
        }
    }), JB0 = E0("$ZodCheckMinLength", (A, Q) => {
        TX.init(A, Q), A._zod.when = (B) => {
            let G = B.value;
            return !Ka(G) && G.length !== void 0
        }, A._zod.onattach.push((B) => {
            let G = B._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
            if (Q.minimum > G) B._zod.bag.minimum = Q.minimum
        }), A._zod.check = (B) => {
            let G = B.value;
            if (G.length >= Q.minimum) return;
            let Y = M_A(G);
            B.issues.push({
                origin: Y,
                code: "too_small",
                minimum: Q.minimum,
                inclusive: !0,
                input: G,
                inst: A,
                continue: !Q.abort
            })
        }
    }), XB0 = E0("$ZodCheckLengthEquals", (A, Q) => {
        TX.init(A, Q), A._zod.when = (B) => {
            let G = B.value;
            return !Ka(G) && G.length !== void 0
        }, A._zod.onattach.push((B) => {
            let G = B._zod.bag;
            G.minimum = Q.length, G.maximum = Q.length, G.length = Q.length
        }), A._zod.check = (B) => {
            let G = B.value,
                Z = G.length;
            if (Z === Q.length) return;
            let Y = M_A(G),
                J = Z > Q.length;
            B.issues.push({
                origin: Y,
                ...J ? {
                    code: "too_big",
                    maximum: Q.length
                } : {
                    code: "too_small",
                    minimum: Q.length
                },
                inclusive: !0,
                exact: !0,
                input: B.value,
                inst: A,
                continue: !Q.abort
            })
        }
    }), DIA = E0("$ZodCheckStringFormat", (A, Q) => {
        var B, G;
        if (TX.init(A, Q), A._zod.onattach.push((Z) => {
                let Y = Z._zod.bag;
                if (Y.format = Q.format, Q.pattern) Y.patterns ?? (Y.patterns = new Set), Y.patterns.add(Q.pattern)
            }), Q.pattern)(B = A._zod).check ?? (B.check = (Z) => {
            if (Q.pattern.lastIndex = 0, Q.pattern.test(Z.value)) return;
            Z.issues.push({
                origin: "string",
                code: "invalid_format",
                format: Q.format,
                input: Z.value,
                ...Q.pattern ? {
                    pattern: Q.pattern.toString()
                } : {},
                inst: A,
                continue: !Q.abort
            })
        });
        else(G = A._zod).check ?? (G.check = () => {})
    }), IB0 = E0("$ZodCheckRegex", (A, Q) => {
        DIA.init(A, Q), A._zod.check = (B) => {
            if (Q.pattern.lastIndex = 0, Q.pattern.test(B.value)) return;
            B.issues.push({
                origin: "string",
                code: "invalid_format",
                format: "regex",
                input: B.value,
                pattern: Q.pattern.toString(),
                inst: A,
                continue: !Q.abort
            })
        }
    }), WB0 = E0("$ZodCheckLowerCase", (A, Q) => {
        Q.pattern ?? (Q.pattern = sQ0), DIA.init(A, Q)
    }), KB0 = E0("$ZodCheckUpperCase", (A, Q) => {
        Q.pattern ?? (Q.pattern = tQ0), DIA.init(A, Q)
    }), VB0 = E0("$ZodCheckIncludes", (A, Q) => {
        TX.init(A, Q);
        let B = gu(Q.includes),
            G = new RegExp(typeof Q.position === "number" ? `^.{${Q.position}}${B}` : B);
        Q.pattern = G, A._zod.onattach.push((Z) => {
            let Y = Z._zod.bag;
            Y.patterns ?? (Y.patterns = new Set), Y.patterns.add(G)
        }), A._zod.check = (Z) => {
            if (Z.value.includes(Q.includes, Q.position)) return;
            Z.issues.push({
                origin: "string",
                code: "invalid_format",
                format: "includes",
                includes: Q.includes,
                input: Z.value,
                inst: A,
                continue: !Q.abort
            })
        }
    }), HB0 = E0("$ZodCheckStartsWith", (A, Q) => {
        TX.init(A, Q);
        let B = new RegExp(`^${gu(Q.prefix)}.*`);
        Q.pattern ?? (Q.pattern = B), A._zod.onattach.push((G) => {
            let Z = G._zod.bag;
            Z.patterns ?? (Z.patterns = new Set), Z.patterns.add(B)
        }), A._zod.check = (G) => {
            if (G.value.startsWith(Q.prefix)) return;
            G.issues.push({
                origin: "string",
                code: "invalid_format",
                format: "starts_with",
                prefix: Q.prefix,
                input: G.value,
                inst: A,
                continue: !Q.abort
            })
        }
    }), DB0 = E0("$ZodCheckEndsWith", (A, Q) => {
        TX.init(A, Q);
        let B = new RegExp(`.*${gu(Q.suffix)}$`);
        Q.pattern ?? (Q.pattern = B), A._zod.onattach.push((G) => {
            let Z = G._zod.bag;
            Z.patterns ?? (Z.patterns = new Set), Z.patterns.add(B)
        }), A._zod.check = (G) => {
            if (G.value.endsWith(Q.suffix)) return;
            G.issues.push({
                origin: "string",
                code: "invalid_format",
                format: "ends_with",
                suffix: Q.suffix,
                input: G.value,
                inst: A,
                continue: !Q.abort
            })
        }
    });
    FB0 = E0("$ZodCheckProperty", (A, Q) => {
        TX.init(A, Q), A._zod.check = (B) => {
            let G = Q.schema._zod.run({
                value: B.value[Q.property],
                issues: []
            }, {});
            if (G instanceof Promise) return G.then((Z) => bdB(Z, B, Q.property));
            bdB(G, B, Q.property);
            return
        }
    }), EB0 = E0("$ZodCheckMimeType", (A, Q) => {
        TX.init(A, Q);
        let B = new Set(Q.mime);
        A._zod.onattach.push((G) => {
            G._zod.bag.mime = Q.mime
        }), A._zod.check = (G) => {
            if (B.has(G.value.type)) return;
            G.issues.push({
                code: "invalid_value",
                values: Q.mime,
                input: G.value.type,
                inst: A
            })
        }
    }), zB0 = E0("$ZodCheckOverwrite", (A, Q) => {
        TX.init(A, Q), A._zod.check = (B) => {
            B.value = Q.tx(B.value)
        }
    })
});
