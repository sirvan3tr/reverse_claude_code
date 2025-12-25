function n(A, Q) {
    if (sp === null) {
        SEA.push({
            eventName: A,
            metadata: Q,
            async: !1
        });
        return
    }
    sp.logEvent(A, Q)
}
