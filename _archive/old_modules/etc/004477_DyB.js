function DyB(A, Q) {
    let {
        cleanupBeforeAbort: B,
        abortSignal: G,
        abortErrorMsg: Z
    } = Q !== null && Q !== void 0 ? Q : {};
    return new Promise((Y, J) => {
        function X() {
            J(new zXA(Z !== null && Z !== void 0 ? Z : "The operation was aborted."))
        }

        function I() {
            G === null || G === void 0 || G.removeEventListener("abort", W)
        }

        function W() {
            B === null || B === void 0 || B(), I(), X()
        }
        if (G === null || G === void 0 ? void 0 : G.aborted) return X();
        try {
            A((K) => {
                I(), Y(K)
            }, (K) => {
                I(), J(K)
            })
        } catch (K) {
            J(K)
        }
        G === null || G === void 0 || G.addEventListener("abort", W)
    })
}
