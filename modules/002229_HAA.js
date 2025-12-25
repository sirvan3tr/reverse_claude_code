var HAA = U((q26) => {
    var Hy = KK(),
        nB6 = LA("url"),
        aB6 = LA("buffer"),
        oB6 = LA("http"),
        nT1 = MU(),
        rB6 = dO();

    function YUA(A) {
        return new Promise((Q, B) => {
            let G = oB6.request({
                method: "GET",
                ...A,
                hostname: A.hostname?.replace(/^\[(.+)\]$/, "$1")
            });
            G.on("error", (Z) => {
                B(Object.assign(new Hy.ProviderError("Unable to connect to instance metadata service"), Z)), G.destroy()
            }), G.on("timeout", () => {
                B(new Hy.ProviderError("TimeoutError from instance metadata service")), G.destroy()
            }), G.on("response", (Z) => {
                let {
                    statusCode: Y = 400
                } = Z;
                if (Y < 200 || 300 <= Y) B(Object.assign(new Hy.ProviderError("Error response received from instance metadata service"), {
                    statusCode: Y
                })), G.destroy();
                let J = [];
                Z.on("data", (X) => {
                    J.push(X)
                }), Z.on("end", () => {
                    Q(aB6.Buffer.concat(J)), G.destroy()
                })
            }), G.end()
        })
    }
    var rUQ = (A) => Boolean(A) && typeof A === "object" && typeof A.AccessKeyId === "string" && typeof A.SecretAccessKey === "string" && typeof A.Token === "string" && typeof A.Expiration === "string",
        sUQ = (A) => ({
            accessKeyId: A.AccessKeyId,
            secretAccessKey: A.SecretAccessKey,
            sessionToken: A.Token,
            expiration: new Date(A.Expiration),
            ...A.AccountId && {
                accountId: A.AccountId
            }
        }),
        tUQ = 1000,
        eUQ = 0,
        aT1 = ({
            maxRetries: A = eUQ,
            timeout: Q = tUQ
        }) => ({
            maxRetries: A,
            timeout: Q
        }),
        lT1 = (A, Q) => {
            let B = A();
            for (let G = 0; G < Q; G++) B = B.catch(A);
            return B
        },
        tlA = "AWS_CONTAINER_CREDENTIALS_FULL_URI",
        elA = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
        iT1 = "AWS_CONTAINER_AUTHORIZATION_TOKEN",
        sB6 = (A = {}) => {
            let {
                timeout: Q,
                maxRetries: B
            } = aT1(A);
            return () => lT1(async () => {
                let G = await B26({
                        logger: A.logger
                    }),
                    Z = JSON.parse(await tB6(Q, G));
                if (!rUQ(Z)) throw new Hy.CredentialsProviderError("Invalid response received from instance metadata service.", {
                    logger: A.logger
                });
                return sUQ(Z)
            }, B)
        },
        tB6 = async (A, Q) => {
            if (process.env[iT1]) Q.headers = {
                ...Q.headers,
                Authorization: process.env[iT1]
            };
            return (await YUA({
                ...Q,
                timeout: A
            })).toString()
        }, eB6 = "169.254.170.2", A26 = {
            localhost: !0,
            "127.0.0.1": !0
        }, Q26 = {
            "http:": !0,
            "https:": !0
        }, B26 = async ({
            logger: A
        }) => {
            if (process.env[elA]) return {
                hostname: eB6,
                path: process.env[elA]
            };
            if (process.env[tlA]) {
                let Q = nB6.parse(process.env[tlA]);
                if (!Q.hostname || !(Q.hostname in A26)) throw new Hy.CredentialsProviderError(`${Q.hostname} is not a valid container metadata service hostname`, {
                    tryNextLink: !1,
                    logger: A
                });
                if (!Q.protocol || !(Q.protocol in Q26)) throw new Hy.CredentialsProviderError(`${Q.protocol} is not a valid container metadata service protocol`, {
                    tryNextLink: !1,
                    logger: A
                });
                return {
                    ...Q,
                    port: Q.port ? parseInt(Q.port, 10) : void 0
                }
            }
            throw new Hy.CredentialsProviderError(`The container metadata credential provider cannot be used unless the ${elA} or ${tlA} environment variable is set`, {
                tryNextLink: !1,
                logger: A
            })
        };
    class oT1 extends Hy.CredentialsProviderError {
        tryNextLink;
        name = "InstanceMetadataV1FallbackError";
        constructor(A, Q = !0) {
            super(A, Q);
            this.tryNextLink = Q, Object.setPrototypeOf(this, oT1.prototype)
        }
    }
    q26.Endpoint = void 0;
    (function(A) {
        A.IPv4 = "http://169.254.169.254", A.IPv6 = "http://[fd00:ec2::254]"
    })(q26.Endpoint || (q26.Endpoint = {}));
    var G26 = "AWS_EC2_METADATA_SERVICE_ENDPOINT",
        Z26 = "ec2_metadata_service_endpoint",
        Y26 = {
            environmentVariableSelector: (A) => A[G26],
            configFileSelector: (A) => A[Z26],
            default: void 0
        },
        b7A;
    (function(A) {
        A.IPv4 = "IPv4", A.IPv6 = "IPv6"
    })(b7A || (b7A = {}));
    var J26 = "AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE",
        X26 = "ec2_metadata_service_endpoint_mode",
        I26 = {
            environmentVariableSelector: (A) => A[J26],
            configFileSelector: (A) => A[X26],
            default: b7A.IPv4
        },
        AwQ = async () => rB6.parseUrl(await W26() || await K26()), W26 = async () => nT1.loadConfig(Y26)(), K26 = async () => {
            let A = await nT1.loadConfig(I26)();
            switch (A) {
                case b7A.IPv4:
                    return q26.Endpoint.IPv4;
                case b7A.IPv6:
                    return q26.Endpoint.IPv6;
                default:
                    throw Error(`Unsupported endpoint mode: ${A}. Select from ${Object.values(b7A)}`)
            }
        }, V26 = 300, H26 = 300, D26 = "https://docs.aws.amazon.com/sdkref/latest/guide/feature-static-credentials.html", nUQ = (A, Q) => {
            let B = V26 + Math.floor(Math.random() * H26),
                G = new Date(Date.now() + B * 1000);
            Q.warn(`Attempting credential expiration extension due to a credential service availability issue. A refresh of these credentials will be attempted after ${new Date(G)}.
For more information, please visit: ` + D26);
            let Z = A.originalExpiration ?? A.expiration;
            return {
                ...A,
                ...Z ? {
                    originalExpiration: Z
                } : {},
                expiration: G
            }
        }, F26 = (A, Q = {}) => {
            let B = Q?.logger || console,
                G;
            return async () => {
                let Z;
                try {
                    if (Z = await A(), Z.expiration && Z.expiration.getTime() < Date.now()) Z = nUQ(Z, B)
                } catch (Y) {
                    if (G) B.warn("Credential renew failed: ", Y), Z = nUQ(G, B);
                    else throw Y
                }
                return G = Z, Z
            }
        }, QwQ = "/latest/meta-data/iam/security-credentials/", E26 = "/latest/api/token", cT1 = "AWS_EC2_METADATA_V1_DISABLED", aUQ = "ec2_metadata_v1_disabled", oUQ = "x-aws-ec2-metadata-token", z26 = (A = {}) => F26(C26(A), {
            logger: A.logger
        }), C26 = (A = {}) => {
            let Q = !1,
                {
                    logger: B,
                    profile: G
                } = A,
                {
                    timeout: Z,
                    maxRetries: Y
                } = aT1(A),
                J = async (X, I) => {
                    if (Q || I.headers?.[oUQ] == null) {
                        let V = !1,
                            H = !1,
                            D = await nT1.loadConfig({
                                environmentVariableSelector: (F) => {
                                    let E = F[cT1];
                                    if (H = !!E && E !== "false", E === void 0) throw new Hy.CredentialsProviderError(`${cT1} not set in env, checking config file next.`, {
                                        logger: A.logger
                                    });
                                    return H
                                },
                                configFileSelector: (F) => {
                                    let E = F[aUQ];
                                    return V = !!E && E !== "false", V
                                },
                                default: !1
                            }, {
                                profile: G
                            })();
                        if (A.ec2MetadataV1Disabled || D) {
                            let F = [];
                            if (A.ec2MetadataV1Disabled) F.push("credential provider initialization (runtime option ec2MetadataV1Disabled)");
                            if (V) F.push(`config file profile (${aUQ})`);
                            if (H) F.push(`process environment variable (${cT1})`);
                            throw new oT1(`AWS EC2 Metadata v1 fallback has been blocked by AWS SDK configuration in the following: [${F.join(", ")}].`)
                        }
                    }
                    let K = (await lT1(async () => {
                        let V;
                        try {
                            V = await U26(I)
                        } catch (H) {
                            if (H.statusCode === 401) Q = !1;
                            throw H
                        }
                        return V
                    }, X)).trim();
                    return lT1(async () => {
                        let V;
                        try {
                            V = await w26(K, I, A)
                        } catch (H) {
                            if (H.statusCode === 401) Q = !1;
                            throw H
                        }
                        return V
                    }, X)
                };
            return async () => {
                let X = await AwQ();
                if (Q) return B?.debug("AWS SDK Instance Metadata", "using v1 fallback (no token fetch)"), J(Y, {
                    ...X,
                    timeout: Z
                });
                else {
                    let I;
                    try {
                        I = (await $26({
                            ...X,
                            timeout: Z
                        })).toString()
                    } catch (W) {
                        if (W?.statusCode === 400) throw Object.assign(W, {
                            message: "EC2 Metadata token request returned error"
                        });
                        else if (W.message === "TimeoutError" || [403, 404, 405].includes(W.statusCode)) Q = !0;
                        return B?.debug("AWS SDK Instance Metadata", "using v1 fallback (initial)"), J(Y, {
                            ...X,
                            timeout: Z
                        })
                    }
                    return J(Y, {
                        ...X,
                        headers: {
                            [oUQ]: I
                        },
                        timeout: Z
                    })
                }
            }
        }, $26 = async (A) => YUA({
            ...A,
            path: E26,
            method: "PUT",
            headers: {
                "x-aws-ec2-metadata-token-ttl-seconds": "21600"
            }
        }), U26 = async (A) => (await YUA({
            ...A,
            path: QwQ
        })).toString(), w26 = async (A, Q, B) => {
            let G = JSON.parse((await YUA({
                ...Q,
                path: QwQ + A
            })).toString());
            if (!rUQ(G)) throw new Hy.CredentialsProviderError("Invalid response received from instance metadata service.", {
                logger: B.logger
            });
            return sUQ(G)
        };
    q26.DEFAULT_MAX_RETRIES = eUQ;
    q26.DEFAULT_TIMEOUT = tUQ;
    q26.ENV_CMDS_AUTH_TOKEN = iT1;
    q26.ENV_CMDS_FULL_URI = tlA;
    q26.ENV_CMDS_RELATIVE_URI = elA;
    q26.fromContainerMetadata = sB6;
    q26.fromInstanceMetadata = z26;
    q26.getInstanceMetadataEndpoint = AwQ;
    q26.httpRequest = YUA;
    q26.providerConfigFromInit = aT1
});
