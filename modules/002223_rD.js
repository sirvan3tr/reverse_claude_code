var rD = U((IQ6) => {
    var EX = Vy(),
        y7A = r$Q(),
        Dl = IT1(),
        FUQ = iR1(),
        DUQ = TE(),
        r06 = WUQ(),
        s06 = HUQ(),
        t06 = (A, Q) => {
            let B = A,
                G = EX.NO_RETRY_INCREMENT,
                Z = EX.RETRY_COST,
                Y = EX.TIMEOUT_RETRY_COST,
                J = A,
                X = (V) => V.name === "TimeoutError" ? Y : Z,
                I = (V) => X(V) <= J;
            return Object.freeze({
                hasRetryTokens: I,
                retrieveRetryTokens: (V) => {
                    if (!I(V)) throw Error("No retry token available");
                    let H = X(V);
                    return J -= H, H
                },
                releaseRetryTokens: (V) => {
                    J += V ?? G, J = Math.min(J, B)
                }
            })
        },
        EUQ = (A, Q) => Math.floor(Math.min(EX.MAXIMUM_RETRY_DELAY, Math.random() * 2 ** Q * A)),
        zUQ = (A) => {
            if (!A) return !1;
            return Dl.isRetryableByTrait(A) || Dl.isClockSkewError(A) || Dl.isThrottlingError(A) || Dl.isTransientError(A)
        },
        CUQ = (A) => {
            if (A instanceof Error) return A;
            if (A instanceof Object) return Object.assign(Error(), A);
            if (typeof A === "string") return Error(A);
            return Error(`AWS SDK error wrapper for ${A}`)
        };
    class _T1 {
        maxAttemptsProvider;
        retryDecider;
        delayDecider;
        retryQuota;
        mode = EX.RETRY_MODES.STANDARD;
        constructor(A, Q) {
            this.maxAttemptsProvider = A, this.retryDecider = Q?.retryDecider ?? zUQ, this.delayDecider = Q?.delayDecider ?? EUQ, this.retryQuota = Q?.retryQuota ?? t06(EX.INITIAL_RETRY_TOKENS)
        }
        shouldRetry(A, Q, B) {
            return Q < B && this.retryDecider(A) && this.retryQuota.hasRetryTokens(A)
        }
        async getMaxAttempts() {
            let A;
            try {
                A = await this.maxAttemptsProvider()
            } catch (Q) {
                A = EX.DEFAULT_MAX_ATTEMPTS
            }
            return A
        }
        async retry(A, Q, B) {
            let G, Z = 0,
                Y = 0,
                J = await this.getMaxAttempts(),
                {
                    request: X
                } = Q;
            if (y7A.HttpRequest.isInstance(X)) X.headers[EX.INVOCATION_ID_HEADER] = FUQ.v4();
            while (!0) try {
                if (y7A.HttpRequest.isInstance(X)) X.headers[EX.REQUEST_HEADER] = `attempt=${Z+1}; max=${J}`;
                if (B?.beforeRequest) await B.beforeRequest();
                let {
                    response: I,
                    output: W
                } = await A(Q);
                if (B?.afterRequest) B.afterRequest(I);
                return this.retryQuota.releaseRetryTokens(G), W.$metadata.attempts = Z + 1, W.$metadata.totalRetryDelay = Y, {
                    response: I,
                    output: W
                }
            } catch (I) {
                let W = CUQ(I);
                if (Z++, this.shouldRetry(W, Z, J)) {
                    G = this.retryQuota.retrieveRetryTokens(W);
                    let K = this.delayDecider(Dl.isThrottlingError(W) ? EX.THROTTLING_RETRY_DELAY_BASE : EX.DEFAULT_RETRY_DELAY_BASE, Z),
                        V = e06(W.$response),
                        H = Math.max(V || 0, K);
                    Y += H, await new Promise((D) => setTimeout(D, H));
                    continue
                }
                if (!W.$metadata) W.$metadata = {};
                throw W.$metadata.attempts = Z, W.$metadata.totalRetryDelay = Y, W
            }
        }
    }
    var e06 = (A) => {
        if (!y7A.HttpResponse.isInstance(A)) return;
        let Q = Object.keys(A.headers).find((Y) => Y.toLowerCase() === "retry-after");
        if (!Q) return;
        let B = A.headers[Q],
            G = Number(B);
        if (!Number.isNaN(G)) return G * 1000;
        return new Date(B).getTime() - Date.now()
    };
    class $UQ extends _T1 {
        rateLimiter;
        constructor(A, Q) {
            let {
                rateLimiter: B,
                ...G
            } = Q ?? {};
            super(A, G);
            this.rateLimiter = B ?? new EX.DefaultRateLimiter, this.mode = EX.RETRY_MODES.ADAPTIVE
        }
        async retry(A, Q) {
            return super.retry(A, Q, {
                beforeRequest: async () => {
                    return this.rateLimiter.getSendToken()
                },
                afterRequest: (B) => {
                    this.rateLimiter.updateClientSendingRate(B)
                }
            })
        }
    }
    var MT1 = "AWS_MAX_ATTEMPTS",
        RT1 = "max_attempts",
        AQ6 = {
            environmentVariableSelector: (A) => {
                let Q = A[MT1];
                if (!Q) return;
                let B = parseInt(Q);
                if (Number.isNaN(B)) throw Error(`Environment variable ${MT1} mast be a number, got "${Q}"`);
                return B
            },
            configFileSelector: (A) => {
                let Q = A[RT1];
                if (!Q) return;
                let B = parseInt(Q);
                if (Number.isNaN(B)) throw Error(`Shared config file entry ${RT1} mast be a number, got "${Q}"`);
                return B
            },
            default: EX.DEFAULT_MAX_ATTEMPTS
        },
        QQ6 = (A) => {
            let {
                retryStrategy: Q,
                retryMode: B,
                maxAttempts: G
            } = A, Z = DUQ.normalizeProvider(G ?? EX.DEFAULT_MAX_ATTEMPTS);
            return Object.assign(A, {
                maxAttempts: Z,
                retryStrategy: async () => {
                    if (Q) return Q;
                    if (await DUQ.normalizeProvider(B)() === EX.RETRY_MODES.ADAPTIVE) return new EX.AdaptiveRetryStrategy(Z);
                    return new EX.StandardRetryStrategy(Z)
                }
            })
        },
        UUQ = "AWS_RETRY_MODE",
        wUQ = "retry_mode",
        BQ6 = {
            environmentVariableSelector: (A) => A[UUQ],
            configFileSelector: (A) => A[wUQ],
            default: EX.DEFAULT_RETRY_MODE
        },
        qUQ = () => (A) => async (Q) => {
            let {
                request: B
            } = Q;
            if (y7A.HttpRequest.isInstance(B)) delete B.headers[EX.INVOCATION_ID_HEADER], delete B.headers[EX.REQUEST_HEADER];
            return A(Q)
        }, NUQ = {
            name: "omitRetryHeadersMiddleware",
            tags: ["RETRY", "HEADERS", "OMIT_RETRY_HEADERS"],
            relation: "before",
            toMiddleware: "awsAuthMiddleware",
            override: !0
        }, GQ6 = (A) => ({
            applyToStack: (Q) => {
                Q.addRelativeTo(qUQ(), NUQ)
            }
        }), LUQ = (A) => (Q, B) => async (G) => {
            let Z = await A.retryStrategy(),
                Y = await A.maxAttempts();
            if (ZQ6(Z)) {
                Z = Z;
                let J = await Z.acquireInitialRetryToken(B.partition_id),
                    X = Error(),
                    I = 0,
                    W = 0,
                    {
                        request: K
                    } = G,
                    V = y7A.HttpRequest.isInstance(K);
                if (V) K.headers[EX.INVOCATION_ID_HEADER] = FUQ.v4();
                while (!0) try {
                    if (V) K.headers[EX.REQUEST_HEADER] = `attempt=${I+1}; max=${Y}`;
                    let {
                        response: H,
                        output: D
                    } = await Q(G);
                    return Z.recordSuccess(J), D.$metadata.attempts = I + 1, D.$metadata.totalRetryDelay = W, {
                        response: H,
                        output: D
                    }
                } catch (H) {
                    let D = YQ6(H);
                    if (X = CUQ(H), V && s06.isStreamingPayload(K)) throw (B.logger instanceof r06.NoOpLogger ? console : B.logger)?.warn("An error was encountered in a non-retryable streaming request."), X;
                    try {
                        J = await Z.refreshRetryTokenForRetry(J, D)
                    } catch (E) {
                        if (!X.$metadata) X.$metadata = {};
                        throw X.$metadata.attempts = I + 1, X.$metadata.totalRetryDelay = W, X
                    }
                    I = J.getRetryCount();
                    let F = J.getRetryDelay();
                    W += F, await new Promise((E) => setTimeout(E, F))
                }
            } else {
                if (Z = Z, Z?.mode) B.userAgent = [...B.userAgent || [],
                    ["cfg/retry-mode", Z.mode]
                ];
                return Z.retry(Q, G)
            }
        }, ZQ6 = (A) => typeof A.acquireInitialRetryToken < "u" && typeof A.refreshRetryTokenForRetry < "u" && typeof A.recordSuccess < "u", YQ6 = (A) => {
            let Q = {
                    error: A,
                    errorType: JQ6(A)
                },
                B = MUQ(A.$response);
            if (B) Q.retryAfterHint = B;
            return Q
        }, JQ6 = (A) => {
            if (Dl.isThrottlingError(A)) return "THROTTLING";
            if (Dl.isTransientError(A)) return "TRANSIENT";
            if (Dl.isServerError(A)) return "SERVER_ERROR";
            return "CLIENT_ERROR"
        }, OUQ = {
            name: "retryMiddleware",
            tags: ["RETRY"],
            step: "finalizeRequest",
            priority: "high",
            override: !0
        }, XQ6 = (A) => ({
            applyToStack: (Q) => {
                Q.add(LUQ(A), OUQ)
            }
        }), MUQ = (A) => {
            if (!y7A.HttpResponse.isInstance(A)) return;
            let Q = Object.keys(A.headers).find((Y) => Y.toLowerCase() === "retry-after");
            if (!Q) return;
            let B = A.headers[Q],
                G = Number(B);
            if (!Number.isNaN(G)) return new Date(G * 1000);
            return new Date(B)
        };
    IQ6.AdaptiveRetryStrategy = $UQ;
    IQ6.CONFIG_MAX_ATTEMPTS = RT1;
    IQ6.CONFIG_RETRY_MODE = wUQ;
    IQ6.ENV_MAX_ATTEMPTS = MT1;
    IQ6.ENV_RETRY_MODE = UUQ;
    IQ6.NODE_MAX_ATTEMPT_CONFIG_OPTIONS = AQ6;
    IQ6.NODE_RETRY_MODE_CONFIG_OPTIONS = BQ6;
    IQ6.StandardRetryStrategy = _T1;
    IQ6.defaultDelayDecider = EUQ;
    IQ6.defaultRetryDecider = zUQ;
    IQ6.getOmitRetryHeadersPlugin = GQ6;
    IQ6.getRetryAfterHint = MUQ;
    IQ6.getRetryPlugin = XQ6;
    IQ6.omitRetryHeadersMiddleware = qUQ;
    IQ6.omitRetryHeadersMiddlewareOptions = NUQ;
    IQ6.resolveRetryConfig = QQ6;
    IQ6.retryMiddleware = LUQ;
    IQ6.retryMiddlewareOptions = OUQ
});
