var Tp1 = O(() => {
    JNA = {
        fromJSON(A) {
            return {
                seconds: zYB(A.seconds) ? globalThis.Number(A.seconds) : 0,
                nanos: zYB(A.nanos) ? globalThis.Number(A.nanos) : 0
            }
        },
        toJSON(A) {
            let Q = {};
            if (A.seconds !== void 0) Q.seconds = Math.round(A.seconds);
            if (A.nanos !== void 0) Q.nanos = Math.round(A.nanos);
            return Q
        },
        create(A) {
            return JNA.fromPartial(A ?? {})
        },
        fromPartial(A) {
            let Q = ra8();
            return Q.seconds = A.seconds ?? 0, Q.nanos = A.nanos ?? 0, Q
        }
    }
});

