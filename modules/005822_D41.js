var D41 = O(() => {
    tC();
    tC();
    e90();
    H41();
    W40();
    K3 = E0("ZodType", (A, Q) => {
        return $6.init(A, Q), A.def = Q, Object.defineProperty(A, "_def", {
            value: Q
        }), A.check = (...B) => {
            return A.clone({
                ...Q,
                checks: [...Q.checks ?? [], ...B.map((G) => typeof G === "function" ? {
                    _zod: {
                        check: G,
                        def: {
                            check: "custom"
                        },
                        onattach: []
                    }
                } : G)]
            })
        }, A.clone = (B, G) => rN(A, B, G), A.brand = () => A, A.register = (B, G) => {
            return B.add(A, G), A
        }, A.parse = (B, G) => Y40(A, B, G, {
            callee: A.parse
        }), A.safeParse = (B, G) => X40(A, B, G), A.parseAsync = async (B, G) => J40(A, B, G, {
            callee: A.parseAsync
        }), A.safeParseAsync = async (B, G) => I40(A, B, G), A.spa = A.safeParseAsync, A.refine = (B, G) => A.check(ycB(B, G)), A.superRefine = (B) => A.check(vcB(B)), A.overwrite = (B) => A.check(du(B)), A.optional = () => E9(A), A.nullable = () => E41(A), A.nullish = () => E9(E41(A)), A.nonoptional = (B) => qcB(A, B), A.array = () => dB(A), A.or = (B) => UZ([A, B]), A.and = (B) => XjA(A, B), A.transform = (B) => z41(A, k40(B)), A.default = (B) => $cB(A, B), A.prefault = (B) => wcB(A, B), A.catch = (B) => OcB(A, B), A.pipe = (B) => z41(A, B), A.readonly = () => _cB(A), A.describe = (B) => {
            let G = A.clone();
            return Ak.add(G, {
                description: B
            }), G
        }, Object.defineProperty(A, "description", {
            get() {
                return Ak.get(A)?.description
            },
            configurable: !0
        }), A.meta = (...B) => {
            if (B.length === 0) return Ak.get(A);
            let G = A.clone();
            return Ak.add(G, B[0]), G
        }, A.isOptional = () => A.safeParse(void 0).success, A.isNullable = () => A.safeParse(null).success, A
    }), V40 = E0("_ZodString", (A, Q) => {
        HBA.init(A, Q), K3.init(A, Q);
        let B = A._zod.bag;
        A.format = B.format ?? null, A.minLength = B.minimum ?? null, A.maxLength = B.maximum ?? null, A.regex = (...G) => A.check(m_A(...G)), A.includes = (...G) => A.check(c_A(...G)), A.startsWith = (...G) => A.check(l_A(...G)), A.endsWith = (...G) => A.check(i_A(...G)), A.min = (...G) => A.check(Va(...G)), A.max = (...G) => A.check($IA(...G)), A.length = (...G) => A.check(UIA(...G)), A.nonempty = (...G) => A.check(Va(1, ...G)), A.lowercase = (G) => A.check(d_A(G)), A.uppercase = (G) => A.check(p_A(G)), A.trim = () => A.check(o_A()), A.normalize = (...G) => A.check(a_A(...G)), A.toLowerCase = () => A.check(r_A()), A.toUpperCase = () => A.check(s_A())
    }), BjA = E0("ZodString", (A, Q) => {
        HBA.init(A, Q), V40.init(A, Q), A.email = (B) => A.check(u91(H40, B)), A.url = (B) => A.check(l91(D40, B)), A.jwt = (B) => A.check(J41(T40, B)), A.emoji = (B) => A.check(i91(E40, B)), A.guid = (B) => A.check(g_A(F41, B)), A.uuid = (B) => A.check(m91(pu, B)), A.uuidv4 = (B) => A.check(d91(pu, B)), A.uuidv6 = (B) => A.check(p91(pu, B)), A.uuidv7 = (B) => A.check(c91(pu, B)), A.nanoid = (B) => A.check(n91(z40, B)), A.guid = (B) => A.check(g_A(F41, B)), A.cuid = (B) => A.check(a91(C40, B)), A.cuid2 = (B) => A.check(o91($40, B)), A.ulid = (B) => A.check(r91(U40, B)), A.base64 = (B) => A.check(G41(R40, B)), A.base64url = (B) => A.check(Z41(_40, B)), A.xid = (B) => A.check(s91(w40, B)), A.ksuid = (B) => A.check(t91(q40, B)), A.ipv4 = (B) => A.check(e91(N40, B)), A.ipv6 = (B) => A.check(A41(L40, B)), A.cidrv4 = (B) => A.check(Q41(O40, B)), A.cidrv6 = (B) => A.check(B41(M40, B)), A.e164 = (B) => A.check(Y41(j40, B)), A.datetime = (B) => A.check(A40(B)), A.date = (B) => A.check(Q40(B)), A.time = (B) => A.check(B40(B)), A.duration = (B) => A.check(G40(B))
    });
    jY = E0("ZodStringFormat", (A, Q) => {
        iZ.init(A, Q), V40.init(A, Q)
    }), H40 = E0("ZodEmail", (A, Q) => {
        NB0.init(A, Q), jY.init(A, Q)
    });
    F41 = E0("ZodGUID", (A, Q) => {
        wB0.init(A, Q), jY.init(A, Q)
    });
    pu = E0("ZodUUID", (A, Q) => {
        qB0.init(A, Q), jY.init(A, Q)
    });
    D40 = E0("ZodURL", (A, Q) => {
        LB0.init(A, Q), jY.init(A, Q)
    });
    E40 = E0("ZodEmoji", (A, Q) => {
        OB0.init(A, Q), jY.init(A, Q)
    });
    z40 = E0("ZodNanoID", (A, Q) => {
        MB0.init(A, Q), jY.init(A, Q)
    });
    C40 = E0("ZodCUID", (A, Q) => {
        RB0.init(A, Q), jY.init(A, Q)
    });
    $40 = E0("ZodCUID2", (A, Q) => {
        _B0.init(A, Q), jY.init(A, Q)
    });
    U40 = E0("ZodULID", (A, Q) => {
        jB0.init(A, Q), jY.init(A, Q)
    });
    w40 = E0("ZodXID", (A, Q) => {
        TB0.init(A, Q), jY.init(A, Q)
    });
    q40 = E0("ZodKSUID", (A, Q) => {
        PB0.init(A, Q), jY.init(A, Q)
    });
    N40 = E0("ZodIPv4", (A, Q) => {
        kB0.init(A, Q), jY.init(A, Q)
    });
    L40 = E0("ZodIPv6", (A, Q) => {
        bB0.init(A, Q), jY.init(A, Q)
    });
    O40 = E0("ZodCIDRv4", (A, Q) => {
        fB0.init(A, Q), jY.init(A, Q)
    });
    M40 = E0("ZodCIDRv6", (A, Q) => {
        hB0.init(A, Q), jY.init(A, Q)
    });
    R40 = E0("ZodBase64", (A, Q) => {
        uB0.init(A, Q), jY.init(A, Q)
    });
    _40 = E0("ZodBase64URL", (A, Q) => {
        mB0.init(A, Q), jY.init(A, Q)
    });
    j40 = E0("ZodE164", (A, Q) => {
        dB0.init(A, Q), jY.init(A, Q)
    });
    T40 = E0("ZodJWT", (A, Q) => {
        pB0.init(A, Q), jY.init(A, Q)
    });
    AcB = E0("ZodCustomStringFormat", (A, Q) => {
        cB0.init(A, Q), jY.init(A, Q)
    });
    GjA = E0("ZodNumber", (A, Q) => {
        k91.init(A, Q), K3.init(A, Q), A.gt = (G, Z) => A.check(mu(G, Z)), A.gte = (G, Z) => A.check(Cw(G, Z)), A.min = (G, Z) => A.check(Cw(G, Z)), A.lt = (G, Z) => A.check(uu(G, Z)), A.lte = (G, Z) => A.check(ER(G, Z)), A.max = (G, Z) => A.check(ER(G, Z)), A.int = (G) => A.check(K40(G)), A.safe = (G) => A.check(K40(G)), A.positive = (G) => A.check(mu(0, G)), A.nonnegative = (G) => A.check(Cw(0, G)), A.negative = (G) => A.check(uu(0, G)), A.nonpositive = (G) => A.check(ER(0, G)), A.multipleOf = (G, Z) => A.check(FBA(G, Z)), A.step = (G, Z) => A.check(FBA(G, Z)), A.finite = () => A;
        let B = A._zod.bag;
        A.minValue = Math.max(B.minimum ?? Number.NEGATIVE_INFINITY, B.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, A.maxValue = Math.min(B.maximum ?? Number.POSITIVE_INFINITY, B.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, A.isInt = (B.format ?? "").includes("int") || Number.isSafeInteger(B.multipleOf ?? 0.5), A.isFinite = !0, A.format = B.format ?? null
    });
    LIA = E0("ZodNumberFormat", (A, Q) => {
        lB0.init(A, Q), GjA.init(A, Q)
    });
    ZjA = E0("ZodBoolean", (A, Q) => {
        x_A.init(A, Q), K3.init(A, Q)
    });
    YjA = E0("ZodBigInt", (A, Q) => {
        b91.init(A, Q), K3.init(A, Q), A.gte = (G, Z) => A.check(Cw(G, Z)), A.min = (G, Z) => A.check(Cw(G, Z)), A.gt = (G, Z) => A.check(mu(G, Z)), A.gte = (G, Z) => A.check(Cw(G, Z)), A.min = (G, Z) => A.check(Cw(G, Z)), A.lt = (G, Z) => A.check(uu(G, Z)), A.lte = (G, Z) => A.check(ER(G, Z)), A.max = (G, Z) => A.check(ER(G, Z)), A.positive = (G) => A.check(mu(BigInt(0), G)), A.negative = (G) => A.check(uu(BigInt(0), G)), A.nonpositive = (G) => A.check(ER(BigInt(0), G)), A.nonnegative = (G) => A.check(Cw(BigInt(0), G)), A.multipleOf = (G, Z) => A.check(FBA(G, Z));
        let B = A._zod.bag;
        A.minValue = B.minimum ?? null, A.maxValue = B.maximum ?? null, A.format = B.format ?? null
    });
    P40 = E0("ZodBigIntFormat", (A, Q) => {
        iB0.init(A, Q), YjA.init(A, Q)
    });
    QcB = E0("ZodSymbol", (A, Q) => {
        nB0.init(A, Q), K3.init(A, Q)
    });
    BcB = E0("ZodUndefined", (A, Q) => {
        aB0.init(A, Q), K3.init(A, Q)
    });
    GcB = E0("ZodNull", (A, Q) => {
        oB0.init(A, Q), K3.init(A, Q)
    });
    ZcB = E0("ZodAny", (A, Q) => {
        rB0.init(A, Q), K3.init(A, Q)
    });
    YcB = E0("ZodUnknown", (A, Q) => {
        FIA.init(A, Q), K3.init(A, Q)
    });
    JcB = E0("ZodNever", (A, Q) => {
        sB0.init(A, Q), K3.init(A, Q)
    });
    XcB = E0("ZodVoid", (A, Q) => {
        tB0.init(A, Q), K3.init(A, Q)
    });
    $41 = E0("ZodDate", (A, Q) => {
        eB0.init(A, Q), K3.init(A, Q), A.min = (G, Z) => A.check(Cw(G, Z)), A.max = (G, Z) => A.check(ER(G, Z));
        let B = A._zod.bag;
        A.minDate = B.minimum ? new Date(B.minimum) : null, A.maxDate = B.maximum ? new Date(B.maximum) : null
    });
    IcB = E0("ZodArray", (A, Q) => {
        y_A.init(A, Q), K3.init(A, Q), A.element = Q.element, A.min = (B, G) => A.check(Va(B, G)), A.nonempty = (B) => A.check(Va(1, B)), A.max = (B, G) => A.check($IA(B, G)), A.length = (B, G) => A.check(UIA(B, G)), A.unwrap = () => A.element
    });
    U41 = E0("ZodObject", (A, Q) => {
        A20.init(A, Q), K3.init(A, Q), mB.defineLazy(A, "shape", () => Q.shape), A.keyof = () => iH(Object.keys(A._zod.def.shape)), A.catchall = (B) => A.clone({
            ...A._zod.def,
            catchall: B
        }), A.passthrough = () => A.clone({
            ...A._zod.def,
            catchall: EW()
        }), A.loose = () => A.clone({
            ...A._zod.def,
            catchall: EW()
        }), A.strict = () => A.clone({
            ...A._zod.def,
            catchall: C41()
        }), A.strip = () => A.clone({
            ...A._zod.def,
            catchall: void 0
        }), A.extend = (B) => {
            return mB.extend(A, B)
        }, A.merge = (B) => mB.merge(A, B), A.pick = (B) => mB.pick(A, B), A.omit = (B) => mB.omit(A, B), A.partial = (...B) => mB.partial(b40, A, B[0]), A.required = (...B) => mB.required(f40, A, B[0])
    });
    x40 = E0("ZodUnion", (A, Q) => {
        f91.init(A, Q), K3.init(A, Q), A.options = Q.options
    });
    WcB = E0("ZodDiscriminatedUnion", (A, Q) => {
        x40.init(A, Q), Q20.init(A, Q)
    });
    KcB = E0("ZodIntersection", (A, Q) => {
        B20.init(A, Q), K3.init(A, Q)
    });
    VcB = E0("ZodTuple", (A, Q) => {
        DBA.init(A, Q), K3.init(A, Q), A.rest = (B) => A.clone({
            ...A._zod.def,
            rest: B
        })
    });
    y40 = E0("ZodRecord", (A, Q) => {
        G20.init(A, Q), K3.init(A, Q), A.keyType = Q.keyType, A.valueType = Q.valueType
    });
    HcB = E0("ZodMap", (A, Q) => {
        Z20.init(A, Q), K3.init(A, Q), A.keyType = Q.keyType, A.valueType = Q.valueType
    });
    DcB = E0("ZodSet", (A, Q) => {
        Y20.init(A, Q), K3.init(A, Q), A.min = (...B) => A.check(EBA(...B)), A.nonempty = (B) => A.check(EBA(1, B)), A.max = (...B) => A.check(CIA(...B)), A.size = (...B) => A.check(u_A(...B))
    });
    QjA = E0("ZodEnum", (A, Q) => {
        J20.init(A, Q), K3.init(A, Q), A.enum = Q.entries, A.options = Object.values(Q.entries);
        let B = new Set(Object.keys(Q.entries));
        A.extract = (G, Z) => {
            let Y = {};
            for (let J of G)
                if (B.has(J)) Y[J] = Q.entries[J];
                else throw Error(`Key ${J} not found in enum`);
            return new QjA({
                ...Q,
                checks: [],
                ...mB.normalizeParams(Z),
                entries: Y
            })
        }, A.exclude = (G, Z) => {
            let Y = {
                ...Q.entries
            };
            for (let J of G)
                if (B.has(J)) delete Y[J];
                else throw Error(`Key ${J} not found in enum`);
            return new QjA({
                ...Q,
                checks: [],
                ...mB.normalizeParams(Z),
                entries: Y
            })
        }
    });
    FcB = E0("ZodLiteral", (A, Q) => {
        X20.init(A, Q), K3.init(A, Q), A.values = new Set(Q.values), Object.defineProperty(A, "value", {
            get() {
                if (Q.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
                return Q.values[0]
            }
        })
    });
    EcB = E0("ZodFile", (A, Q) => {
        I20.init(A, Q), K3.init(A, Q), A.min = (B, G) => A.check(EBA(B, G)), A.max = (B, G) => A.check(CIA(B, G)), A.mime = (B, G) => A.check(n_A(Array.isArray(B) ? B : [B], G))
    });
    v40 = E0("ZodTransform", (A, Q) => {
        v_A.init(A, Q), K3.init(A, Q), A._zod.parse = (B, G) => {
            B.addIssue = (Y) => {
                if (typeof Y === "string") B.issues.push(mB.issue(Y, B.value, Q));
                else {
                    let J = Y;
                    if (J.fatal) J.continue = !1;
                    J.code ?? (J.code = "custom"), J.input ?? (J.input = B.value), J.inst ?? (J.inst = A), J.continue ?? (J.continue = !0), B.issues.push(mB.issue(J))
                }
            };
            let Z = Q.transform(B.value, B);
            if (Z instanceof Promise) return Z.then((Y) => {
                return B.value = Y, B
            });
            return B.value = Z, B
        }
    });
    b40 = E0("ZodOptional", (A, Q) => {
        W20.init(A, Q), K3.init(A, Q), A.unwrap = () => A._zod.def.innerType
    });
    zcB = E0("ZodNullable", (A, Q) => {
        K20.init(A, Q), K3.init(A, Q), A.unwrap = () => A._zod.def.innerType
    });
    CcB = E0("ZodDefault", (A, Q) => {
        V20.init(A, Q), K3.init(A, Q), A.unwrap = () => A._zod.def.innerType, A.removeDefault = A.unwrap
    });
    UcB = E0("ZodPrefault", (A, Q) => {
        H20.init(A, Q), K3.init(A, Q), A.unwrap = () => A._zod.def.innerType
    });
    f40 = E0("ZodNonOptional", (A, Q) => {
        D20.init(A, Q), K3.init(A, Q), A.unwrap = () => A._zod.def.innerType
    });
    NcB = E0("ZodSuccess", (A, Q) => {
        F20.init(A, Q), K3.init(A, Q), A.unwrap = () => A._zod.def.innerType
    });
    LcB = E0("ZodCatch", (A, Q) => {
        E20.init(A, Q), K3.init(A, Q), A.unwrap = () => A._zod.def.innerType, A.removeCatch = A.unwrap
    });
    McB = E0("ZodNaN", (A, Q) => {
        z20.init(A, Q), K3.init(A, Q)
    });
    h40 = E0("ZodPipe", (A, Q) => {
        k_A.init(A, Q), K3.init(A, Q), A.in = Q.in, A.out = Q.out
    });
    RcB = E0("ZodReadonly", (A, Q) => {
        C20.init(A, Q), K3.init(A, Q)
    });
    jcB = E0("ZodTemplateLiteral", (A, Q) => {
        $20.init(A, Q), K3.init(A, Q)
    });
    TcB = E0("ZodLazy", (A, Q) => {
        w20.init(A, Q), K3.init(A, Q), A.unwrap = () => A._zod.def.getter()
    });
    ScB = E0("ZodPromise", (A, Q) => {
        U20.init(A, Q), K3.init(A, Q), A.unwrap = () => A._zod.def.innerType
    });
    q41 = E0("ZodCustom", (A, Q) => {
        q20.init(A, Q), K3.init(A, Q)
    })
});

