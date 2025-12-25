function RxB() {
    return {
        name: "throttlingRetryStrategy",
        retry({
            response: A
        }) {
            let Q = OxB(A);
            if (!Number.isFinite(Q)) return {
                skipStrategy: !0
            };
            return {
                retryAfterInMs: Q
            }
        }
    }
}
