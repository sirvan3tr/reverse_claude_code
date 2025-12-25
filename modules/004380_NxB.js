function NxB(A, Q, B) {
    return new Promise((G, Z) => {
        let Y = void 0,
            J = void 0,
            X = () => {
                return Z(new Tn((B === null || B === void 0 ? void 0 : B.abortErrorMsg) ? B === null || B === void 0 ? void 0 : B.abortErrorMsg : V$3))
            },
            I = () => {
                if ((B === null || B === void 0 ? void 0 : B.abortSignal) && J) B.abortSignal.removeEventListener("abort", J)
            };
        if (J = () => {
                if (Y) clearTimeout(Y);
                return I(), X()
            }, (B === null || B === void 0 ? void 0 : B.abortSignal) && B.abortSignal.aborted) return X();
        if (Y = setTimeout(() => {
                I(), G(Q)
            }, A), B === null || B === void 0 ? void 0 : B.abortSignal) B.abortSignal.addEventListener("abort", J)
    })
}

