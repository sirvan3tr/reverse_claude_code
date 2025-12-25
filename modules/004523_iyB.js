function iyB() {
    return {
        name: DU3,
        sendRequest: async (A, Q) => {
            if (!A.abortSignal) return Q(A);
            let {
                abortSignal: B,
                cleanup: G
            } = JB1(A.abortSignal);
            A.abortSignal = B;
            try {
                return await Q(A)
            } finally {
                G === null || G === void 0 || G()
            }
        }
    }
}
