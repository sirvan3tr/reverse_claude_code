function XU3() {
    return {
        createRequestHeaders: () => {
            return {}
        },
        parseTraceparentHeader: () => {
            return
        },
        startSpan: (A, Q) => {
            return {
                span: JU3(),
                tracingContext: byB({
                    parentContext: Q.tracingContext
                })
            }
        },
        withContext(A, Q, ...B) {
            return Q(...B)
        }
    }
}

