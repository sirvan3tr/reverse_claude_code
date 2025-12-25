async function tp(A, Q) {
    if (sp === null) {
        SEA.push({
            eventName: A,
            metadata: Q,
            async: !0
        });
        return
    }
    await sp.logEventAsync(A, Q)
}
