var Vy = U((U16) => {
    var F16 = IT1();
    U16.RETRY_MODES = void 0;
    (function(A) {
        A.STANDARD = "standard", A.ADAPTIVE = "adaptive"
    })(U16.RETRY_MODES || (U16.RETRY_MODES = {}));
    var WT1 = 3,
        E16 = U16.RETRY_MODES.STANDARD;
    class alA {
        static setTimeoutFn = setTimeout;
        beta;
        minCapacity;
        minFillRate;
        scaleConstant;
        smooth;
        currentCapacity = 0;
        enabled = !1;
        lastMaxRate = 0;
        measuredTxRate = 0;
        requestCount = 0;
        fillRate;
        lastThrottleTime;
        lastTimestamp = 0;
        lastTxRateBucket;
        maxCapacity;
        timeWindow = 0;
        constructor(A) {
            this.beta = A?.beta ?? 0.7, this.minCapacity = A?.minCapacity ?? 1, this.minFillRate = A?.minFillRate ?? 0.5, this.scaleConstant = A?.scaleConstant ?? 0.4, this.smooth = A?.smooth ?? 0.8;
            let Q = this.getCurrentTimeInSeconds();
            this.lastThrottleTime = Q, this.lastTxRateBucket = Math.floor(this.getCurrentTimeInSeconds()), this.fillRate = this.minFillRate, this.maxCapacity = this.minCapacity
        }
        getCurrentTimeInSeconds() {
            return Date.now() / 1000
        }
        async getSendToken() {
            return this.acquireTokenBucket(1)
        }
        async acquireTokenBucket(A) {
            if (!this.enabled) return;
            if (this.refillTokenBucket(), A > this.currentCapacity) {
                let Q = (A - this.currentCapacity) / this.fillRate * 1000;
                await new Promise((B) => alA.setTimeoutFn(B, Q))
            }
            this.currentCapacity = this.currentCapacity - A
        }
        refillTokenBucket() {
            let A = this.getCurrentTimeInSeconds();
            if (!this.lastTimestamp) {
                this.lastTimestamp = A;
                return
            }
            let Q = (A - this.lastTimestamp) * this.fillRate;
            this.currentCapacity = Math.min(this.maxCapacity, this.currentCapacity + Q), this.lastTimestamp = A
        }
        updateClientSendingRate(A) {
            let Q;
            if (this.updateMeasuredRate(), F16.isThrottlingError(A)) {
                let G = !this.enabled ? this.measuredTxRate : Math.min(this.measuredTxRate, this.fillRate);
                this.lastMaxRate = G, this.calculateTimeWindow(), this.lastThrottleTime = this.getCurrentTimeInSeconds(), Q = this.cubicThrottle(G), this.enableTokenBucket()
            } else this.calculateTimeWindow(), Q = this.cubicSuccess(this.getCurrentTimeInSeconds());
            let B = Math.min(Q, 2 * this.measuredTxRate);
            this.updateTokenBucketRate(B)
        }
        calculateTimeWindow() {
            this.timeWindow = this.getPrecise(Math.pow(this.lastMaxRate * (1 - this.beta) / this.scaleConstant, 0.3333333333333333))
        }
        cubicThrottle(A) {
            return this.getPrecise(A * this.beta)
        }
        cubicSuccess(A) {
            return this.getPrecise(this.scaleConstant * Math.pow(A - this.lastThrottleTime - this.timeWindow, 3) + this.lastMaxRate)
        }
        enableTokenBucket() {
            this.enabled = !0
        }
        updateTokenBucketRate(A) {
            this.refillTokenBucket(), this.fillRate = Math.max(A, this.minFillRate), this.maxCapacity = Math.max(A, this.minCapacity), this.currentCapacity = Math.min(this.currentCapacity, this.maxCapacity)
        }
        updateMeasuredRate() {
            let A = this.getCurrentTimeInSeconds(),
                Q = Math.floor(A * 2) / 2;
            if (this.requestCount++, Q > this.lastTxRateBucket) {
                let B = this.requestCount / (Q - this.lastTxRateBucket);
                this.measuredTxRate = this.getPrecise(B * this.smooth + this.measuredTxRate * (1 - this.smooth)), this.requestCount = 0, this.lastTxRateBucket = Q
            }
        }
        getPrecise(A) {
            return parseFloat(A.toFixed(8))
        }
    }
    var AUA = 100,
        VT1 = 20000,
        m$Q = 500,
        KT1 = 500,
        d$Q = 5,
        p$Q = 10,
        c$Q = 1,
        z16 = "amz-sdk-invocation-id",
        C16 = "amz-sdk-request",
        $16 = () => {
            let A = AUA;
            return {
                computeNextBackoffDelay: (G) => {
                    return Math.floor(Math.min(VT1, Math.random() * 2 ** G * A))
                },
                setDelayBase: (G) => {
                    A = G
                }
            }
        },
        u$Q = ({
            retryDelay: A,
            retryCount: Q,
            retryCost: B
        }) => {
            return {
                getRetryCount: () => Q,
                getRetryDelay: () => Math.min(VT1, A),
                getRetryCost: () => B
            }
        };
    class olA {
        maxAttempts;
        mode = U16.RETRY_MODES.STANDARD;
        capacity = KT1;
        retryBackoffStrategy = $16();
        maxAttemptsProvider;
        constructor(A) {
            this.maxAttempts = A, this.maxAttemptsProvider = typeof A === "function" ? A : async () => A
        }
        async acquireInitialRetryToken(A) {
            return u$Q({
                retryDelay: AUA,
                retryCount: 0
            })
        }
        async refreshRetryTokenForRetry(A, Q) {
            let B = await this.getMaxAttempts();
            if (this.shouldRetry(A, Q, B)) {
                let G = Q.errorType;
                this.retryBackoffStrategy.setDelayBase(G === "THROTTLING" ? m$Q : AUA);
                let Z = this.retryBackoffStrategy.computeNextBackoffDelay(A.getRetryCount()),
                    Y = Q.retryAfterHint ? Math.max(Q.retryAfterHint.getTime() - Date.now() || 0, Z) : Z,
                    J = this.getCapacityCost(G);
                return this.capacity -= J, u$Q({
                    retryDelay: Y,
                    retryCount: A.getRetryCount() + 1,
                    retryCost: J
                })
            }
            throw Error("No retry token available")
        }
        recordSuccess(A) {
            this.capacity = Math.max(KT1, this.capacity + (A.getRetryCost() ?? c$Q))
        }
        getCapacity() {
            return this.capacity
        }
        async getMaxAttempts() {
            try {
                return await this.maxAttemptsProvider()
            } catch (A) {
                return console.warn(`Max attempts provider could not resolve. Using default of ${WT1}`), WT1
            }
        }
        shouldRetry(A, Q, B) {
            return A.getRetryCount() + 1 < B && this.capacity >= this.getCapacityCost(Q.errorType) && this.isRetryableError(Q.errorType)
        }
        getCapacityCost(A) {
            return A === "TRANSIENT" ? p$Q : d$Q
        }
        isRetryableError(A) {
            return A === "THROTTLING" || A === "TRANSIENT"
        }
    }
    class l$Q {
        maxAttemptsProvider;
        rateLimiter;
        standardRetryStrategy;
        mode = U16.RETRY_MODES.ADAPTIVE;
        constructor(A, Q) {
            this.maxAttemptsProvider = A;
            let {
                rateLimiter: B
            } = Q ?? {};
            this.rateLimiter = B ?? new alA, this.standardRetryStrategy = new olA(A)
        }
        async acquireInitialRetryToken(A) {
            return await this.rateLimiter.getSendToken(), this.standardRetryStrategy.acquireInitialRetryToken(A)
        }
        async refreshRetryTokenForRetry(A, Q) {
            return this.rateLimiter.updateClientSendingRate(Q), this.standardRetryStrategy.refreshRetryTokenForRetry(A, Q)
        }
        recordSuccess(A) {
            this.rateLimiter.updateClientSendingRate({}), this.standardRetryStrategy.recordSuccess(A)
        }
    }
    class i$Q extends olA {
        computeNextBackoffDelay;
        constructor(A, Q = AUA) {
            super(typeof A === "function" ? A : async () => A);
            if (typeof Q === "number") this.computeNextBackoffDelay = () => Q;
            else this.computeNextBackoffDelay = Q
        }
        async refreshRetryTokenForRetry(A, Q) {
            let B = await super.refreshRetryTokenForRetry(A, Q);
            return B.getRetryDelay = () => this.computeNextBackoffDelay(B.getRetryCount()), B
        }
    }
    U16.AdaptiveRetryStrategy = l$Q;
    U16.ConfiguredRetryStrategy = i$Q;
    U16.DEFAULT_MAX_ATTEMPTS = WT1;
    U16.DEFAULT_RETRY_DELAY_BASE = AUA;
    U16.DEFAULT_RETRY_MODE = E16;
    U16.DefaultRateLimiter = alA;
    U16.INITIAL_RETRY_TOKENS = KT1;
    U16.INVOCATION_ID_HEADER = z16;
    U16.MAXIMUM_RETRY_DELAY = VT1;
    U16.NO_RETRY_INCREMENT = c$Q;
    U16.REQUEST_HEADER = C16;
    U16.RETRY_COST = d$Q;
    U16.StandardRetryStrategy = olA;
    U16.THROTTLING_RETRY_DELAY_BASE = m$Q;
    U16.TIMEOUT_RETRY_COST = p$Q
});
