var AW = U((gt4) => {
    var Hl = gCQ(),
        dlA = TE(),
        Nt4 = Nj(),
        dCQ = "AWS_USE_DUALSTACK_ENDPOINT",
        pCQ = "use_dualstack_endpoint",
        Lt4 = !1,
        Ot4 = {
            environmentVariableSelector: (A) => Hl.booleanSelector(A, dCQ, Hl.SelectorType.ENV),
            configFileSelector: (A) => Hl.booleanSelector(A, pCQ, Hl.SelectorType.CONFIG),
            default: !1
        },
        cCQ = "AWS_USE_FIPS_ENDPOINT",
        lCQ = "use_fips_endpoint",
        Mt4 = !1,
        Rt4 = {
            environmentVariableSelector: (A) => Hl.booleanSelector(A, cCQ, Hl.SelectorType.ENV),
            configFileSelector: (A) => Hl.booleanSelector(A, lCQ, Hl.SelectorType.CONFIG),
            default: !1
        },
        _t4 = (A) => {
            let {
                tls: Q,
                endpoint: B,
                urlParser: G,
                useDualstackEndpoint: Z
            } = A;
            return Object.assign(A, {
                tls: Q ?? !0,
                endpoint: dlA.normalizeProvider(typeof B === "string" ? G(B) : B),
                isCustomEndpoint: !0,
                useDualstackEndpoint: dlA.normalizeProvider(Z ?? !1)
            })
        },
        jt4 = async (A) => {
            let {
                tls: Q = !0
            } = A, B = await A.region();
            if (!new RegExp(/^([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9])$/).test(B)) throw Error("Invalid region in client config");
            let Z = await A.useDualstackEndpoint(),
                Y = await A.useFipsEndpoint(),
                {
                    hostname: J
                } = await A.regionInfoProvider(B, {
                    useDualstackEndpoint: Z,
                    useFipsEndpoint: Y
                }) ?? {};
            if (!J) throw Error("Cannot resolve hostname from client config");
            return A.urlParser(`${Q?"https:":"http:"}//${J}`)
        }, Tt4 = (A) => {
            let Q = dlA.normalizeProvider(A.useDualstackEndpoint ?? !1),
                {
                    endpoint: B,
                    useFipsEndpoint: G,
                    urlParser: Z,
                    tls: Y
                } = A;
            return Object.assign(A, {
                tls: Y ?? !0,
                endpoint: B ? dlA.normalizeProvider(typeof B === "string" ? Z(B) : B) : () => jt4({
                    ...A,
                    useDualstackEndpoint: Q,
                    useFipsEndpoint: G
                }),
                isCustomEndpoint: !!B,
                useDualstackEndpoint: Q
            })
        }, iCQ = "AWS_REGION", nCQ = "region", Pt4 = {
            environmentVariableSelector: (A) => A[iCQ],
            configFileSelector: (A) => A[nCQ],
            default: () => {
                throw Error("Region is missing")
            }
        }, St4 = {
            preferredFile: "credentials"
        }, uCQ = new Set, xt4 = (A, Q = Nt4.isValidHostLabel) => {
            if (!uCQ.has(A) && !Q(A))
                if (A === "*") console.warn('@smithy/config-resolver WARN - Please use the caller region instead of "*". See "sigv4a" in https://github.com/aws/aws-sdk-js-v3/blob/main/supplemental-docs/CLIENTS.md.');
                else throw Error(`Region not accepted: region="${A}" is not a valid hostname component.`);
            else uCQ.add(A)
        }, aCQ = (A) => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), yt4 = (A) => aCQ(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, vt4 = (A) => {
            let {
                region: Q,
                useFipsEndpoint: B
            } = A;
            if (!Q) throw Error("Region is missing");
            return Object.assign(A, {
                region: async () => {
                    let G = typeof Q === "function" ? await Q() : Q,
                        Z = yt4(G);
                    return xt4(Z), Z
                },
                useFipsEndpoint: async () => {
                    let G = typeof Q === "string" ? Q : await Q();
                    if (aCQ(G)) return !0;
                    return typeof B !== "function" ? Promise.resolve(!!B) : B()
                }
            })
        }, mCQ = (A = [], {
            useFipsEndpoint: Q,
            useDualstackEndpoint: B
        }) => A.find(({
            tags: G
        }) => Q === G.includes("fips") && B === G.includes("dualstack"))?.hostname, kt4 = (A, {
            regionHostname: Q,
            partitionHostname: B
        }) => Q ? Q : B ? B.replace("{region}", A) : void 0, bt4 = (A, {
            partitionHash: Q
        }) => Object.keys(Q || {}).find((B) => Q[B].regions.includes(A)) ?? "aws", ft4 = (A, {
            signingRegion: Q,
            regionRegex: B,
            useFipsEndpoint: G
        }) => {
            if (Q) return Q;
            else if (G) {
                let Z = B.replace("\\\\", "\\").replace(/^\^/g, "\\.").replace(/\$$/g, "\\."),
                    Y = A.match(Z);
                if (Y) return Y[0].slice(1, -1)
            }
        }, ht4 = (A, {
            useFipsEndpoint: Q = !1,
            useDualstackEndpoint: B = !1,
            signingService: G,
            regionHash: Z,
            partitionHash: Y
        }) => {
            let J = bt4(A, {
                    partitionHash: Y
                }),
                X = A in Z ? A : Y[J]?.endpoint ?? A,
                I = {
                    useFipsEndpoint: Q,
                    useDualstackEndpoint: B
                },
                W = mCQ(Z[X]?.variants, I),
                K = mCQ(Y[J]?.variants, I),
                V = kt4(X, {
                    regionHostname: W,
                    partitionHostname: K
                });
            if (V === void 0) throw Error(`Endpoint resolution failed for: ${{resolvedRegion:X,useFipsEndpoint:Q,useDualstackEndpoint:B}}`);
            let H = ft4(V, {
                signingRegion: Z[X]?.signingRegion,
                regionRegex: Y[J].regionRegex,
                useFipsEndpoint: Q
            });
            return {
                partition: J,
                signingService: G,
                hostname: V,
                ...H && {
                    signingRegion: H
                },
                ...Z[X]?.signingService && {
                    signingService: Z[X].signingService
                }
            }
        };
    gt4.CONFIG_USE_DUALSTACK_ENDPOINT = pCQ;
    gt4.CONFIG_USE_FIPS_ENDPOINT = lCQ;
    gt4.DEFAULT_USE_DUALSTACK_ENDPOINT = Lt4;
    gt4.DEFAULT_USE_FIPS_ENDPOINT = Mt4;
    gt4.ENV_USE_DUALSTACK_ENDPOINT = dCQ;
    gt4.ENV_USE_FIPS_ENDPOINT = cCQ;
    gt4.NODE_REGION_CONFIG_FILE_OPTIONS = St4;
    gt4.NODE_REGION_CONFIG_OPTIONS = Pt4;
    gt4.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS = Ot4;
    gt4.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS = Rt4;
    gt4.REGION_ENV_NAME = iCQ;
    gt4.REGION_INI_NAME = nCQ;
    gt4.getRegionInfo = ht4;
    gt4.resolveCustomEndpointsConfig = _t4;
    gt4.resolveEndpointsConfig = Tt4;
    gt4.resolveRegionConfig = vt4
});
