var i7Q = U((l7Q) => {
    Object.defineProperty(l7Q, "__esModule", {
        value: !0
    });

    function xU4(A) {
        return typeof A === "number" && isFinite(A)
    }

    function yU4(A, {
        startTimestamp: Q,
        ...B
    }) {
        if (Q && A.startTimestamp > Q) A.startTimestamp = Q;
        return A.startChild({
            startTimestamp: Q,
            ...B
        })
    }
    l7Q._startChild = yU4;
    l7Q.isMeasurementValue = xU4
});
