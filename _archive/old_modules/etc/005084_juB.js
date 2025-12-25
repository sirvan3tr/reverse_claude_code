function juB(A) {
    return Le1([{
        name: "imdsRetryPolicy",
        retry: ({
            retryCount: Q,
            response: B
        }) => {
            if ((B === null || B === void 0 ? void 0 : B.status) !== 404) return {
                skipStrategy: !0
            };
            return CyB(Q, {
                retryDelayInMs: A.startDelayInMs,
                maxRetryDelayInMs: Pj3
            })
        }
    }], {
        maxRetries: A.maxRetries
    })
}
