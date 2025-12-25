var b_A = O(() => {
    S91();
    IIA();
    R91();
    j91();
    e4();
    $B0();
    e4();
    $6 = E0("$ZodType", (A, Q) => {
        var B;
        A ?? (A = {}), A._zod.def = Q, A._zod.bag = A._zod.bag || {}, A._zod.version = CB0;
        let G = [...A._zod.def.checks ?? []];
        if (A._zod.traits.has("$ZodCheck")) G.unshift(A);
        for (let Z of G)
            for (let Y of Z._zod.onattach) Y(A);
        if (G.length === 0)(B = A._zod).deferred ?? (B.deferred = []), A._zod.deferred?.push(() => {
            A._zod.run = A._zod.parse
        });
        else {
            let Z = (Y, J, X) => {
                let I = WBA(Y),
                    W;
                for (let K of J) {
                    if (K._zod.when) {
                        if (!K._zod.when(Y)) continue
                    } else if (I) continue;
                    let V = Y.issues.length,
                        H = K._zod.check(Y);
                    if (H instanceof Promise && X?.async === !1) throw new hu;
                    if (W || H instanceof Promise) W = (W ?? Promise.resolve()).then(async () => {
                        if (await H, Y.issues.length === V) return;
                        if (!I) I = WBA(Y, V)
                    });
                    else {
                        if (Y.issues.length === V) continue;
                        if (!I) I = WBA(Y, V)
                    }
                }
                if (W) return W.then(() => {
                    return Y
                });
                return Y
            };
            A._zod.run = (Y, J) => {
                let X = A._zod.parse(Y, J);
                if (X instanceof Promise) {
                    if (J.async === !1) throw new hu;
                    return X.then((I) => Z(I, G, J))
                }
                return Z(X, G, J)
            }
        }
        A["~standard"] = {
            validate: (Z) => {
                try {
                    let Y = HIA(A, Z);
                    return Y.success ? {
                        value: Y.data
                    } : {
                        issues: Y.error?.issues
                    }
                } catch (Y) {
                    return S_A(A, Z).then((J) => J.success ? {
                        value: J.data
                    } : {
                        issues: J.error?.issues
                    })
                }
            },
            vendor: "zod",
            version: 1
        }
    }), HBA = E0("$ZodString", (A, Q) => {
        $6.init(A, Q), A._zod.pattern = [...A?._zod.bag?.patterns ?? []].pop() ?? cQ0(A._zod.bag), A._zod.parse = (B, G) => {
            if (Q.coerce) try {
                B.value = String(B.value)
            } catch (Z) {}
            if (typeof B.value === "string") return B;
            return B.issues.push({
                expected: "string",
                code: "invalid_type",
                input: B.value,
                inst: A
            }), B
        }
    }), iZ = E0("$ZodStringFormat", (A, Q) => {
        DIA.init(A, Q), HBA.init(A, Q)
    }), wB0 = E0("$ZodGUID", (A, Q) => {
        Q.pattern ?? (Q.pattern = SQ0), iZ.init(A, Q)
    }), qB0 = E0("$ZodUUID", (A, Q) => {
        if (Q.version) {
            let G = {
                v1: 1,
                v2: 2,
                v3: 3,
                v4: 4,
                v5: 5,
                v6: 6,
                v7: 7,
                v8: 8
            } [Q.version];
            if (G === void 0) throw Error(`Invalid UUID version: "${Q.version}"`);
            Q.pattern ?? (Q.pattern = KBA(G))
        } else Q.pattern ?? (Q.pattern = KBA());
        iZ.init(A, Q)
    }), NB0 = E0("$ZodEmail", (A, Q) => {
        Q.pattern ?? (Q.pattern = xQ0), iZ.init(A, Q)
    }), LB0 = E0("$ZodURL", (A, Q) => {
        iZ.init(A, Q), A._zod.check = (B) => {
            try {
                let G = B.value,
                    Z = new URL(G),
                    Y = Z.href;
                if (Q.hostname) {
                    if (Q.hostname.lastIndex = 0, !Q.hostname.test(Z.hostname)) B.issues.push({
                        code: "invalid_format",
                        format: "url",
                        note: "Invalid hostname",
                        pattern: gQ0.source,
                        input: B.value,
                        inst: A,
                        continue: !Q.abort
                    })
                }
                if (Q.protocol) {
                    if (Q.protocol.lastIndex = 0, !Q.protocol.test(Z.protocol.endsWith(":") ? Z.protocol.slice(0, -1) : Z.protocol)) B.issues.push({
                        code: "invalid_format",
                        format: "url",
                        note: "Invalid protocol",
                        pattern: Q.protocol.source,
                        input: B.value,
                        inst: A,
                        continue: !Q.abort
                    })
                }
                if (!G.endsWith("/") && Y.endsWith("/")) B.value = Y.slice(0, -1);
                else B.value = Y;
                return
            } catch (G) {
                B.issues.push({
                    code: "invalid_format",
                    format: "url",
                    input: B.value,
                    inst: A,
                    continue: !Q.abort
                })
            }
        }
    }), OB0 = E0("$ZodEmoji", (A, Q) => {
        Q.pattern ?? (Q.pattern = yQ0()), iZ.init(A, Q)
    }), MB0 = E0("$ZodNanoID", (A, Q) => {
        Q.pattern ?? (Q.pattern = TQ0), iZ.init(A, Q)
    }), RB0 = E0("$ZodCUID", (A, Q) => {
        Q.pattern ?? (Q.pattern = OQ0), iZ.init(A, Q)
    }), _B0 = E0("$ZodCUID2", (A, Q) => {
        Q.pattern ?? (Q.pattern = MQ0), iZ.init(A, Q)
    }), jB0 = E0("$ZodULID", (A, Q) => {
        Q.pattern ?? (Q.pattern = RQ0), iZ.init(A, Q)
    }), TB0 = E0("$ZodXID", (A, Q) => {
        Q.pattern ?? (Q.pattern = _Q0), iZ.init(A, Q)
    }), PB0 = E0("$ZodKSUID", (A, Q) => {
        Q.pattern ?? (Q.pattern = jQ0), iZ.init(A, Q)
    }), SB0 = E0("$ZodISODateTime", (A, Q) => {
        Q.pattern ?? (Q.pattern = pQ0(Q)), iZ.init(A, Q)
    }), xB0 = E0("$ZodISODate", (A, Q) => {
        Q.pattern ?? (Q.pattern = mQ0), iZ.init(A, Q)
    }), yB0 = E0("$ZodISOTime", (A, Q) => {
        Q.pattern ?? (Q.pattern = dQ0(Q)), iZ.init(A, Q)
    }), vB0 = E0("$ZodISODuration", (A, Q) => {
        Q.pattern ?? (Q.pattern = PQ0), iZ.init(A, Q)
    }), kB0 = E0("$ZodIPv4", (A, Q) => {
        Q.pattern ?? (Q.pattern = vQ0), iZ.init(A, Q), A._zod.onattach.push((B) => {
            let G = B._zod.bag;
            G.format = "ipv4"
        })
    }), bB0 = E0("$ZodIPv6", (A, Q) => {
        Q.pattern ?? (Q.pattern = kQ0), iZ.init(A, Q), A._zod.onattach.push((B) => {
            let G = B._zod.bag;
            G.format = "ipv6"
        }), A._zod.check = (B) => {
            try {
                new URL(`http://[${B.value}]`)
            } catch {
                B.issues.push({
                    code: "invalid_format",
                    format: "ipv6",
                    input: B.value,
                    inst: A,
                    continue: !Q.abort
                })
            }
        }
    }), fB0 = E0("$ZodCIDRv4", (A, Q) => {
        Q.pattern ?? (Q.pattern = bQ0), iZ.init(A, Q)
    }), hB0 = E0("$ZodCIDRv6", (A, Q) => {
        Q.pattern ?? (Q.pattern = fQ0), iZ.init(A, Q), A._zod.check = (B) => {
            let [G, Z] = B.value.split("/");
            try {
                if (!Z) throw Error();
                let Y = Number(Z);
                if (`${Y}` !== Z) throw Error();
                if (Y < 0 || Y > 128) throw Error();
                new URL(`http://[${G}]`)
            } catch {
                B.issues.push({
                    code: "invalid_format",
                    format: "cidrv6",
                    input: B.value,
                    inst: A,
                    continue: !Q.abort
                })
            }
        }
    });
    uB0 = E0("$ZodBase64", (A, Q) => {
        Q.pattern ?? (Q.pattern = hQ0), iZ.init(A, Q), A._zod.onattach.push((B) => {
            B._zod.bag.contentEncoding = "base64"
        }), A._zod.check = (B) => {
            if (gB0(B.value)) return;
            B.issues.push({
                code: "invalid_format",
                format: "base64",
                input: B.value,
                inst: A,
                continue: !Q.abort
            })
        }
    });
    mB0 = E0("$ZodBase64URL", (A, Q) => {
        Q.pattern ?? (Q.pattern = _91), iZ.init(A, Q), A._zod.onattach.push((B) => {
            B._zod.bag.contentEncoding = "base64url"
        }), A._zod.check = (B) => {
            if (rdB(B.value)) return;
            B.issues.push({
                code: "invalid_format",
                format: "base64url",
                input: B.value,
                inst: A,
                continue: !Q.abort
            })
        }
    }), dB0 = E0("$ZodE164", (A, Q) => {
        Q.pattern ?? (Q.pattern = uQ0), iZ.init(A, Q)
    });
    pB0 = E0("$ZodJWT", (A, Q) => {
        iZ.init(A, Q), A._zod.check = (B) => {
            if (sdB(B.value, Q.alg)) return;
            B.issues.push({
                code: "invalid_format",
                format: "jwt",
                input: B.value,
                inst: A,
                continue: !Q.abort
            })
        }
    }), cB0 = E0("$ZodCustomStringFormat", (A, Q) => {
        iZ.init(A, Q), A._zod.check = (B) => {
            if (Q.fn(B.value)) return;
            B.issues.push({
                code: "invalid_format",
                format: Q.format,
                input: B.value,
                inst: A,
                continue: !Q.abort
            })
        }
    }), k91 = E0("$ZodNumber", (A, Q) => {
        $6.init(A, Q), A._zod.pattern = A._zod.bag.pattern ?? nQ0, A._zod.parse = (B, G) => {
            if (Q.coerce) try {
                B.value = Number(B.value)
            } catch (J) {}
            let Z = B.value;
            if (typeof Z === "number" && !Number.isNaN(Z) && Number.isFinite(Z)) return B;
            let Y = typeof Z === "number" ? Number.isNaN(Z) ? "NaN" : !Number.isFinite(Z) ? "Infinity" : void 0 : void 0;
            return B.issues.push({
                expected: "number",
                code: "invalid_type",
                input: Z,
                inst: A,
                ...Y ? {
                    received: Y
                } : {}
            }), B
        }
    }), lB0 = E0("$ZodNumber", (A, Q) => {
        AB0.init(A, Q), k91.init(A, Q)
    }), x_A = E0("$ZodBoolean", (A, Q) => {
        $6.init(A, Q), A._zod.pattern = aQ0, A._zod.parse = (B, G) => {
            if (Q.coerce) try {
                B.value = Boolean(B.value)
            } catch (Y) {}
            let Z = B.value;
            if (typeof Z === "boolean") return B;
            return B.issues.push({
                expected: "boolean",
                code: "invalid_type",
                input: Z,
                inst: A
            }), B
        }
    }), b91 = E0("$ZodBigInt", (A, Q) => {
        $6.init(A, Q), A._zod.pattern = lQ0, A._zod.parse = (B, G) => {
            if (Q.coerce) try {
                B.value = BigInt(B.value)
            } catch (Z) {}
            if (typeof B.value === "bigint") return B;
            return B.issues.push({
                expected: "bigint",
                code: "invalid_type",
                input: B.value,
                inst: A
            }), B
        }
    }), iB0 = E0("$ZodBigInt", (A, Q) => {
        QB0.init(A, Q), b91.init(A, Q)
    }), nB0 = E0("$ZodSymbol", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            let Z = B.value;
            if (typeof Z === "symbol") return B;
            return B.issues.push({
                expected: "symbol",
                code: "invalid_type",
                input: Z,
                inst: A
            }), B
        }
    }), aB0 = E0("$ZodUndefined", (A, Q) => {
        $6.init(A, Q), A._zod.pattern = rQ0, A._zod.values = new Set([void 0]), A._zod.optin = "optional", A._zod.optout = "optional", A._zod.parse = (B, G) => {
            let Z = B.value;
            if (typeof Z > "u") return B;
            return B.issues.push({
                expected: "undefined",
                code: "invalid_type",
                input: Z,
                inst: A
            }), B
        }
    }), oB0 = E0("$ZodNull", (A, Q) => {
        $6.init(A, Q), A._zod.pattern = oQ0, A._zod.values = new Set([null]), A._zod.parse = (B, G) => {
            let Z = B.value;
            if (Z === null) return B;
            return B.issues.push({
                expected: "null",
                code: "invalid_type",
                input: Z,
                inst: A
            }), B
        }
    }), rB0 = E0("$ZodAny", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B) => B
    }), FIA = E0("$ZodUnknown", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B) => B
    }), sB0 = E0("$ZodNever", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            return B.issues.push({
                expected: "never",
                code: "invalid_type",
                input: B.value,
                inst: A
            }), B
        }
    }), tB0 = E0("$ZodVoid", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            let Z = B.value;
            if (typeof Z > "u") return B;
            return B.issues.push({
                expected: "void",
                code: "invalid_type",
                input: Z,
                inst: A
            }), B
        }
    }), eB0 = E0("$ZodDate", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            if (Q.coerce) try {
                B.value = new Date(B.value)
            } catch (X) {}
            let Z = B.value,
                Y = Z instanceof Date;
            if (Y && !Number.isNaN(Z.getTime())) return B;
            return B.issues.push({
                expected: "date",
                code: "invalid_type",
                input: Z,
                ...Y ? {
                    received: "Invalid Date"
                } : {},
                inst: A
            }), B
        }
    });
    y_A = E0("$ZodArray", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            let Z = B.value;
            if (!Array.isArray(Z)) return B.issues.push({
                expected: "array",
                code: "invalid_type",
                input: Z,
                inst: A
            }), B;
            B.value = Array(Z.length);
            let Y = [];
            for (let J = 0; J < Z.length; J++) {
                let X = Z[J],
                    I = Q.element._zod.run({
                        value: X,
                        issues: []
                    }, G);
                if (I instanceof Promise) Y.push(I.then((W) => gdB(W, B, J)));
                else gdB(I, B, J)
            }
            if (Y.length) return Promise.all(Y).then(() => B);
            return B
        }
    });
    A20 = E0("$ZodObject", (A, Q) => {
        $6.init(A, Q);
        let B = q_A(() => {
            let V = Object.keys(Q.shape);
            for (let D of V)
                if (!(Q.shape[D] instanceof $6)) throw Error(`Invalid element at key "${D}": expected a Zod schema`);
            let H = CQ0(Q.shape);
            return {
                shape: Q.shape,
                keys: V,
                keySet: new Set(V),
                numKeys: V.length,
                optionalKeys: new Set(H)
            }
        });
        t7(A._zod, "propValues", () => {
            let V = Q.shape,
                H = {};
            for (let D in V) {
                let F = V[D]._zod;
                if (F.values) {
                    H[D] ?? (H[D] = new Set);
                    for (let E of F.values) H[D].add(E)
                }
            }
            return H
        });
        let G = (V) => {
                let H = new x91(["shape", "payload", "ctx"]),
                    D = B.value,
                    F = (L) => {
                        let N = IBA(L);
                        return `shape[${N}]._zod.run({ value: input[${N}], issues: [] }, ctx)`
                    };
                H.write("const input = payload.value;");
                let E = Object.create(null),
                    z = 0;
                for (let L of D.keys) E[L] = `key_${z++}`;
                H.write("const newResult = {}");
                for (let L of D.keys)
                    if (D.optionalKeys.has(L)) {
                        let N = E[L];
                        H.write(`const ${N} = ${F(L)};`);
                        let M = IBA(L);
                        H.write(`
        if (${N}.issues.length) {
          if (input[${M}] === undefined) {
            if (${M} in input) {
              newResult[${M}] = undefined;
            }
          } else {
            payload.issues = payload.issues.concat(
              ${N}.issues.map((iss) => ({
                ...iss,
                path: iss.path ? [${M}, ...iss.path] : [${M}],
              }))
            );
          }
        } else if (${N}.value === undefined) {
          if (${M} in input) newResult[${M}] = undefined;
        } else {
          newResult[${M}] = ${N}.value;
        }
        `)
                    } else {
                        let N = E[L];
                        H.write(`const ${N} = ${F(L)};`), H.write(`
          if (${N}.issues.length) payload.issues = payload.issues.concat(${N}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${IBA(L)}, ...iss.path] : [${IBA(L)}]
          })));`), H.write(`newResult[${IBA(L)}] = ${N}.value`)
                    } H.write("payload.value = newResult;"), H.write("return payload;");
                let $ = H.compile();
                return (L, N) => $(V, L, N)
            },
            Z, Y = WIA,
            J = !C_A.jitless,
            I = J && EQ0.value,
            W = Q.catchall,
            K;
        A._zod.parse = (V, H) => {
            K ?? (K = B.value);
            let D = V.value;
            if (!Y(D)) return V.issues.push({
                expected: "object",
                code: "invalid_type",
                input: D,
                inst: A
            }), V;
            let F = [];
            if (J && I && H?.async === !1 && H.jitless !== !0) {
                if (!Z) Z = G(Q.shape);
                V = Z(V, H)
            } else {
                V.value = {};
                let N = K.shape;
                for (let M of K.keys) {
                    let R = N[M],
                        j = R._zod.run({
                            value: D[M],
                            issues: []
                        }, H),
                        P = R._zod.optin === "optional" && R._zod.optout === "optional";
                    if (j instanceof Promise) F.push(j.then((b) => P ? udB(b, V, M, D) : y91(b, V, M)));
                    else if (P) udB(j, V, M, D);
                    else y91(j, V, M)
                }
            }
            if (!W) return F.length ? Promise.all(F).then(() => V) : V;
            let E = [],
                z = K.keySet,
                $ = W._zod,
                L = $.def.type;
            for (let N of Object.keys(D)) {
                if (z.has(N)) continue;
                if (L === "never") {
                    E.push(N);
                    continue
                }
                let M = $.run({
                    value: D[N],
                    issues: []
                }, H);
                if (M instanceof Promise) F.push(M.then((R) => y91(R, V, N)));
                else y91(M, V, N)
            }
            if (E.length) V.issues.push({
                code: "unrecognized_keys",
                keys: E,
                input: D,
                inst: A
            });
            if (!F.length) return V;
            return Promise.all(F).then(() => {
                return V
            })
        }
    });
    f91 = E0("$ZodUnion", (A, Q) => {
        $6.init(A, Q), t7(A._zod, "optin", () => Q.options.some((B) => B._zod.optin === "optional") ? "optional" : void 0), t7(A._zod, "optout", () => Q.options.some((B) => B._zod.optout === "optional") ? "optional" : void 0), t7(A._zod, "values", () => {
            if (Q.options.every((B) => B._zod.values)) return new Set(Q.options.flatMap((B) => Array.from(B._zod.values)));
            return
        }), t7(A._zod, "pattern", () => {
            if (Q.options.every((B) => B._zod.pattern)) {
                let B = Q.options.map((G) => G._zod.pattern);
                return new RegExp(`^(${B.map((G)=>N_A(G.source)).join("|")})$`)
            }
            return
        }), A._zod.parse = (B, G) => {
            let Z = !1,
                Y = [];
            for (let J of Q.options) {
                let X = J._zod.run({
                    value: B.value,
                    issues: []
                }, G);
                if (X instanceof Promise) Y.push(X), Z = !0;
                else {
                    if (X.issues.length === 0) return X;
                    Y.push(X)
                }
            }
            if (!Z) return mdB(Y, B, A, G);
            return Promise.all(Y).then((J) => {
                return mdB(J, B, A, G)
            })
        }
    }), Q20 = E0("$ZodDiscriminatedUnion", (A, Q) => {
        f91.init(A, Q);
        let B = A._zod.parse;
        t7(A._zod, "propValues", () => {
            let Z = {};
            for (let Y of Q.options) {
                let J = Y._zod.propValues;
                if (!J || Object.keys(J).length === 0) throw Error(`Invalid discriminated union option at index "${Q.options.indexOf(Y)}"`);
                for (let [X, I] of Object.entries(J)) {
                    if (!Z[X]) Z[X] = new Set;
                    for (let W of I) Z[X].add(W)
                }
            }
            return Z
        });
        let G = q_A(() => {
            let Z = Q.options,
                Y = new Map;
            for (let J of Z) {
                let X = J._zod.propValues[Q.discriminator];
                if (!X || X.size === 0) throw Error(`Invalid discriminated union option at index "${Q.options.indexOf(J)}"`);
                for (let I of X) {
                    if (Y.has(I)) throw Error(`Duplicate discriminator value "${String(I)}"`);
                    Y.set(I, J)
                }
            }
            return Y
        });
        A._zod.parse = (Z, Y) => {
            let J = Z.value;
            if (!WIA(J)) return Z.issues.push({
                code: "invalid_type",
                expected: "object",
                input: J,
                inst: A
            }), Z;
            let X = G.value.get(J?.[Q.discriminator]);
            if (X) return X._zod.run(Z, Y);
            if (Q.unionFallback) return B(Z, Y);
            return Z.issues.push({
                code: "invalid_union",
                errors: [],
                note: "No matching discriminator",
                input: J,
                path: [Q.discriminator],
                inst: A
            }), Z
        }
    }), B20 = E0("$ZodIntersection", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            let Z = B.value,
                Y = Q.left._zod.run({
                    value: Z,
                    issues: []
                }, G),
                J = Q.right._zod.run({
                    value: Z,
                    issues: []
                }, G);
            if (Y instanceof Promise || J instanceof Promise) return Promise.all([Y, J]).then(([I, W]) => {
                return ddB(B, I, W)
            });
            return ddB(B, Y, J)
        }
    });
    DBA = E0("$ZodTuple", (A, Q) => {
        $6.init(A, Q);
        let B = Q.items,
            G = B.length - [...B].reverse().findIndex((Z) => Z._zod.optin !== "optional");
        A._zod.parse = (Z, Y) => {
            let J = Z.value;
            if (!Array.isArray(J)) return Z.issues.push({
                input: J,
                inst: A,
                expected: "tuple",
                code: "invalid_type"
            }), Z;
            Z.value = [];
            let X = [];
            if (!Q.rest) {
                let W = J.length > B.length,
                    K = J.length < G - 1;
                if (W || K) return Z.issues.push({
                    input: J,
                    inst: A,
                    origin: "array",
                    ...W ? {
                        code: "too_big",
                        maximum: B.length
                    } : {
                        code: "too_small",
                        minimum: B.length
                    }
                }), Z
            }
            let I = -1;
            for (let W of B) {
                if (I++, I >= J.length) {
                    if (I >= G) continue
                }
                let K = W._zod.run({
                    value: J[I],
                    issues: []
                }, Y);
                if (K instanceof Promise) X.push(K.then((V) => v91(V, Z, I)));
                else v91(K, Z, I)
            }
            if (Q.rest) {
                let W = J.slice(B.length);
                for (let K of W) {
                    I++;
                    let V = Q.rest._zod.run({
                        value: K,
                        issues: []
                    }, Y);
                    if (V instanceof Promise) X.push(V.then((H) => v91(H, Z, I)));
                    else v91(V, Z, I)
                }
            }
            if (X.length) return Promise.all(X).then(() => Z);
            return Z
        }
    });
    G20 = E0("$ZodRecord", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            let Z = B.value;
            if (!KIA(Z)) return B.issues.push({
                expected: "record",
                code: "invalid_type",
                input: Z,
                inst: A
            }), B;
            let Y = [];
            if (Q.keyType._zod.values) {
                let J = Q.keyType._zod.values;
                B.value = {};
                for (let I of J)
                    if (typeof I === "string" || typeof I === "number" || typeof I === "symbol") {
                        let W = Q.valueType._zod.run({
                            value: Z[I],
                            issues: []
                        }, G);
                        if (W instanceof Promise) Y.push(W.then((K) => {
                            if (K.issues.length) B.issues.push(...zw(I, K.issues));
                            B.value[I] = K.value
                        }));
                        else {
                            if (W.issues.length) B.issues.push(...zw(I, W.issues));
                            B.value[I] = W.value
                        }
                    } let X;
                for (let I in Z)
                    if (!J.has(I)) X = X ?? [], X.push(I);
                if (X && X.length > 0) B.issues.push({
                    code: "unrecognized_keys",
                    input: Z,
                    inst: A,
                    keys: X
                })
            } else {
                B.value = {};
                for (let J of Reflect.ownKeys(Z)) {
                    if (J === "__proto__") continue;
                    let X = Q.keyType._zod.run({
                        value: J,
                        issues: []
                    }, G);
                    if (X instanceof Promise) throw Error("Async schemas not supported in object keys currently");
                    if (X.issues.length) {
                        B.issues.push({
                            origin: "record",
                            code: "invalid_key",
                            issues: X.issues.map((W) => sN(W, G, PK())),
                            input: J,
                            path: [J],
                            inst: A
                        }), B.value[X.value] = X.value;
                        continue
                    }
                    let I = Q.valueType._zod.run({
                        value: Z[J],
                        issues: []
                    }, G);
                    if (I instanceof Promise) Y.push(I.then((W) => {
                        if (W.issues.length) B.issues.push(...zw(J, W.issues));
                        B.value[X.value] = W.value
                    }));
                    else {
                        if (I.issues.length) B.issues.push(...zw(J, I.issues));
                        B.value[X.value] = I.value
                    }
                }
            }
            if (Y.length) return Promise.all(Y).then(() => B);
            return B
        }
    }), Z20 = E0("$ZodMap", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            let Z = B.value;
            if (!(Z instanceof Map)) return B.issues.push({
                expected: "map",
                code: "invalid_type",
                input: Z,
                inst: A
            }), B;
            let Y = [];
            B.value = new Map;
            for (let [J, X] of Z) {
                let I = Q.keyType._zod.run({
                        value: J,
                        issues: []
                    }, G),
                    W = Q.valueType._zod.run({
                        value: X,
                        issues: []
                    }, G);
                if (I instanceof Promise || W instanceof Promise) Y.push(Promise.all([I, W]).then(([K, V]) => {
                    pdB(K, V, B, J, Z, A, G)
                }));
                else pdB(I, W, B, J, Z, A, G)
            }
            if (Y.length) return Promise.all(Y).then(() => B);
            return B
        }
    });
    Y20 = E0("$ZodSet", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            let Z = B.value;
            if (!(Z instanceof Set)) return B.issues.push({
                input: Z,
                inst: A,
                expected: "set",
                code: "invalid_type"
            }), B;
            let Y = [];
            B.value = new Set;
            for (let J of Z) {
                let X = Q.valueType._zod.run({
                    value: J,
                    issues: []
                }, G);
                if (X instanceof Promise) Y.push(X.then((I) => cdB(I, B)));
                else cdB(X, B)
            }
            if (Y.length) return Promise.all(Y).then(() => B);
            return B
        }
    });
    J20 = E0("$ZodEnum", (A, Q) => {
        $6.init(A, Q);
        let B = w_A(Q.entries);
        A._zod.values = new Set(B), A._zod.pattern = new RegExp(`^(${B.filter((G)=>L_A.has(typeof G)).map((G)=>typeof G==="string"?gu(G):G.toString()).join("|")})$`), A._zod.parse = (G, Z) => {
            let Y = G.value;
            if (A._zod.values.has(Y)) return G;
            return G.issues.push({
                code: "invalid_value",
                values: B,
                input: Y,
                inst: A
            }), G
        }
    }), X20 = E0("$ZodLiteral", (A, Q) => {
        $6.init(A, Q), A._zod.values = new Set(Q.values), A._zod.pattern = new RegExp(`^(${Q.values.map((B)=>typeof B==="string"?gu(B):B?B.toString():String(B)).join("|")})$`), A._zod.parse = (B, G) => {
            let Z = B.value;
            if (A._zod.values.has(Z)) return B;
            return B.issues.push({
                code: "invalid_value",
                values: Q.values,
                input: Z,
                inst: A
            }), B
        }
    }), I20 = E0("$ZodFile", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            let Z = B.value;
            if (Z instanceof File) return B;
            return B.issues.push({
                expected: "file",
                code: "invalid_type",
                input: Z,
                inst: A
            }), B
        }
    }), v_A = E0("$ZodTransform", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            let Z = Q.transform(B.value, B);
            if (G.async) return (Z instanceof Promise ? Z : Promise.resolve(Z)).then((J) => {
                return B.value = J, B
            });
            if (Z instanceof Promise) throw new hu;
            return B.value = Z, B
        }
    }), W20 = E0("$ZodOptional", (A, Q) => {
        $6.init(A, Q), A._zod.optin = "optional", A._zod.optout = "optional", t7(A._zod, "values", () => {
            return Q.innerType._zod.values ? new Set([...Q.innerType._zod.values, void 0]) : void 0
        }), t7(A._zod, "pattern", () => {
            let B = Q.innerType._zod.pattern;
            return B ? new RegExp(`^(${N_A(B.source)})?$`) : void 0
        }), A._zod.parse = (B, G) => {
            if (Q.innerType._zod.optin === "optional") return Q.innerType._zod.run(B, G);
            if (B.value === void 0) return B;
            return Q.innerType._zod.run(B, G)
        }
    }), K20 = E0("$ZodNullable", (A, Q) => {
        $6.init(A, Q), t7(A._zod, "optin", () => Q.innerType._zod.optin), t7(A._zod, "optout", () => Q.innerType._zod.optout), t7(A._zod, "pattern", () => {
            let B = Q.innerType._zod.pattern;
            return B ? new RegExp(`^(${N_A(B.source)}|null)$`) : void 0
        }), t7(A._zod, "values", () => {
            return Q.innerType._zod.values ? new Set([...Q.innerType._zod.values, null]) : void 0
        }), A._zod.parse = (B, G) => {
            if (B.value === null) return B;
            return Q.innerType._zod.run(B, G)
        }
    }), V20 = E0("$ZodDefault", (A, Q) => {
        $6.init(A, Q), A._zod.optin = "optional", t7(A._zod, "values", () => Q.innerType._zod.values), A._zod.parse = (B, G) => {
            if (B.value === void 0) return B.value = Q.defaultValue, B;
            let Z = Q.innerType._zod.run(B, G);
            if (Z instanceof Promise) return Z.then((Y) => ldB(Y, Q));
            return ldB(Z, Q)
        }
    });
    H20 = E0("$ZodPrefault", (A, Q) => {
        $6.init(A, Q), A._zod.optin = "optional", t7(A._zod, "values", () => Q.innerType._zod.values), A._zod.parse = (B, G) => {
            if (B.value === void 0) B.value = Q.defaultValue;
            return Q.innerType._zod.run(B, G)
        }
    }), D20 = E0("$ZodNonOptional", (A, Q) => {
        $6.init(A, Q), t7(A._zod, "values", () => {
            let B = Q.innerType._zod.values;
            return B ? new Set([...B].filter((G) => G !== void 0)) : void 0
        }), A._zod.parse = (B, G) => {
            let Z = Q.innerType._zod.run(B, G);
            if (Z instanceof Promise) return Z.then((Y) => idB(Y, A));
            return idB(Z, A)
        }
    });
    F20 = E0("$ZodSuccess", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            let Z = Q.innerType._zod.run(B, G);
            if (Z instanceof Promise) return Z.then((Y) => {
                return B.value = Y.issues.length === 0, B
            });
            return B.value = Z.issues.length === 0, B
        }
    }), E20 = E0("$ZodCatch", (A, Q) => {
        $6.init(A, Q), A._zod.optin = "optional", t7(A._zod, "optout", () => Q.innerType._zod.optout), t7(A._zod, "values", () => Q.innerType._zod.values), A._zod.parse = (B, G) => {
            let Z = Q.innerType._zod.run(B, G);
            if (Z instanceof Promise) return Z.then((Y) => {
                if (B.value = Y.value, Y.issues.length) B.value = Q.catchValue({
                    ...B,
                    error: {
                        issues: Y.issues.map((J) => sN(J, G, PK()))
                    },
                    input: B.value
                }), B.issues = [];
                return B
            });
            if (B.value = Z.value, Z.issues.length) B.value = Q.catchValue({
                ...B,
                error: {
                    issues: Z.issues.map((Y) => sN(Y, G, PK()))
                },
                input: B.value
            }), B.issues = [];
            return B
        }
    }), z20 = E0("$ZodNaN", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            if (typeof B.value !== "number" || !Number.isNaN(B.value)) return B.issues.push({
                input: B.value,
                inst: A,
                expected: "nan",
                code: "invalid_type"
            }), B;
            return B
        }
    }), k_A = E0("$ZodPipe", (A, Q) => {
        $6.init(A, Q), t7(A._zod, "values", () => Q.in._zod.values), t7(A._zod, "optin", () => Q.in._zod.optin), t7(A._zod, "optout", () => Q.out._zod.optout), A._zod.parse = (B, G) => {
            let Z = Q.in._zod.run(B, G);
            if (Z instanceof Promise) return Z.then((Y) => ndB(Y, Q, G));
            return ndB(Z, Q, G)
        }
    });
    C20 = E0("$ZodReadonly", (A, Q) => {
        $6.init(A, Q), t7(A._zod, "propValues", () => Q.innerType._zod.propValues), t7(A._zod, "values", () => Q.innerType._zod.values), t7(A._zod, "optin", () => Q.innerType._zod.optin), t7(A._zod, "optout", () => Q.innerType._zod.optout), A._zod.parse = (B, G) => {
            let Z = Q.innerType._zod.run(B, G);
            if (Z instanceof Promise) return Z.then(adB);
            return adB(Z)
        }
    });
    $20 = E0("$ZodTemplateLiteral", (A, Q) => {
        $6.init(A, Q);
        let B = [];
        for (let G of Q.parts)
            if (G instanceof $6) {
                if (!G._zod.pattern) throw Error(`Invalid template literal part, no pattern found: ${[...G._zod.traits].shift()}`);
                let Z = G._zod.pattern instanceof RegExp ? G._zod.pattern.source : G._zod.pattern;
                if (!Z) throw Error(`Invalid template literal part: ${G._zod.traits}`);
                let Y = Z.startsWith("^") ? 1 : 0,
                    J = Z.endsWith("$") ? Z.length - 1 : Z.length;
                B.push(Z.slice(Y, J))
            } else if (G === null || zQ0.has(typeof G)) B.push(gu(`${G}`));
        else throw Error(`Invalid template literal part: ${G}`);
        A._zod.pattern = new RegExp(`^${B.join("")}$`), A._zod.parse = (G, Z) => {
            if (typeof G.value !== "string") return G.issues.push({
                input: G.value,
                inst: A,
                expected: "template_literal",
                code: "invalid_type"
            }), G;
            if (A._zod.pattern.lastIndex = 0, !A._zod.pattern.test(G.value)) return G.issues.push({
                input: G.value,
                inst: A,
                code: "invalid_format",
                format: "template_literal",
                pattern: A._zod.pattern.source
            }), G;
            return G
        }
    }), U20 = E0("$ZodPromise", (A, Q) => {
        $6.init(A, Q), A._zod.parse = (B, G) => {
            return Promise.resolve(B.value).then((Z) => Q.innerType._zod.run({
                value: Z,
                issues: []
            }, G))
        }
    }), w20 = E0("$ZodLazy", (A, Q) => {
        $6.init(A, Q), t7(A._zod, "innerType", () => Q.getter()), t7(A._zod, "pattern", () => A._zod.innerType._zod.pattern), t7(A._zod, "propValues", () => A._zod.innerType._zod.propValues), t7(A._zod, "optin", () => A._zod.innerType._zod.optin), t7(A._zod, "optout", () => A._zod.innerType._zod.optout), A._zod.parse = (B, G) => {
            return A._zod.innerType._zod.run(B, G)
        }
    }), q20 = E0("$ZodCustom", (A, Q) => {
        TX.init(A, Q), $6.init(A, Q), A._zod.parse = (B, G) => {
            return B
        }, A._zod.check = (B) => {
            let G = B.value,
                Z = Q.fn(G);
            if (Z instanceof Promise) return Z.then((Y) => odB(Y, B, G, A));
            odB(Z, B, G, A);
            return
        }
    })
});

