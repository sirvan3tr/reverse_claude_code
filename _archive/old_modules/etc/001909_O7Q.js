var O7Q = U((L7Q) => {
    Object.defineProperty(L7Q, "__esModule", {
        value: !0
    });
    var y$4 = ve(),
        N7Q = 0,
        hL1 = 1 / 0,
        $pA = 0,
        v$4 = (A) => {
            A.forEach((Q) => {
                if (Q.interactionId) hL1 = Math.min(hL1, Q.interactionId), $pA = Math.max($pA, Q.interactionId), N7Q = $pA ? ($pA - hL1) / 7 + 1 : 0
            })
        },
        gL1, k$4 = () => {
            return gL1 ? N7Q : performance.interactionCount || 0
        },
        b$4 = () => {
            if ("interactionCount" in performance || gL1) return;
            gL1 = y$4.observe("event", v$4, {
                type: "event",
                buffered: !0,
                durationThreshold: 0
            })
        };
    L7Q.getInteractionCount = k$4;
    L7Q.initInteractionCountPolyfill = b$4
});
