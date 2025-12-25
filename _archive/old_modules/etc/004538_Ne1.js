function Ne1() {
    let A = gt1();
    return {
        async sendRequest(Q) {
            let {
                abortSignal: B,
                cleanup: G
            } = Q.abortSignal ? JB1(Q.abortSignal) : {};
            try {
                return Q.abortSignal = B, await A.sendRequest(Q)
            } finally {
                G === null || G === void 0 || G()
            }
        }
    }
}
