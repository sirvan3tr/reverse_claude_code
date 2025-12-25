var IT1 = U((J16) => {
    var sA6 = ["AuthFailure", "InvalidSignatureException", "RequestExpired", "RequestInTheFuture", "RequestTimeTooSkewed", "SignatureDoesNotMatch"],
        tA6 = ["BandwidthLimitExceeded", "EC2ThrottledException", "LimitExceededException", "PriorRequestNotComplete", "ProvisionedThroughputExceededException", "RequestLimitExceeded", "RequestThrottled", "RequestThrottledException", "SlowDown", "ThrottledException", "Throttling", "ThrottlingException", "TooManyRequestsException", "TransactionInProgressException"],
        eA6 = ["TimeoutError", "RequestTimeout", "RequestTimeoutException"],
        A16 = [500, 502, 503, 504],
        Q16 = ["ECONNRESET", "ECONNREFUSED", "EPIPE", "ETIMEDOUT"],
        B16 = ["EHOSTUNREACH", "ENETUNREACH", "ENOTFOUND"],
        f$Q = (A) => A?.$retryable !== void 0,
        G16 = (A) => sA6.includes(A.name),
        h$Q = (A) => A.$metadata?.clockSkewCorrected,
        g$Q = (A) => {
            let Q = new Set(["Failed to fetch", "NetworkError when attempting to fetch resource", "The Internet connection appears to be offline", "Load failed", "Network request failed"]);
            if (!(A && A instanceof TypeError)) return !1;
            return Q.has(A.message)
        },
        Z16 = (A) => A.$metadata?.httpStatusCode === 429 || tA6.includes(A.name) || A.$retryable?.throttling == !0,
        XT1 = (A, Q = 0) => f$Q(A) || h$Q(A) || eA6.includes(A.name) || Q16.includes(A?.code || "") || B16.includes(A?.code || "") || A16.includes(A.$metadata?.httpStatusCode || 0) || g$Q(A) || A.cause !== void 0 && Q <= 10 && XT1(A.cause, Q + 1),
        Y16 = (A) => {
            if (A.$metadata?.httpStatusCode !== void 0) {
                let Q = A.$metadata.httpStatusCode;
                if (500 <= Q && Q <= 599 && !XT1(A)) return !0;
                return !1
            }
            return !1
        };
    J16.isBrowserNetworkError = g$Q;
    J16.isClockSkewCorrectedError = h$Q;
    J16.isClockSkewError = G16;
    J16.isRetryableByTrait = f$Q;
    J16.isServerError = Y16;
    J16.isThrottlingError = Z16;
    J16.isTransientError = XT1
});
