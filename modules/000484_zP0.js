function zP0(A) {
    if (sp !== null) throw Error("Analytics sink already attached - cannot attach more than once");
    if (sp = A, SEA.length > 0) {
        let Q = [...SEA];
        SEA.length = 0, queueMicrotask(() => {
            for (let B of Q)
                if (B.async) sp.logEventAsync(B.eventName, B.metadata);
                else sp.logEvent(B.eventName, B.metadata)
        })
    }
}

