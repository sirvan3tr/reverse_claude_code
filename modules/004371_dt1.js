function dt1(A = {}) {
    let {
        maxRetries: Q = 20
    } = A;
    return {
        name: "redirectPolicy",
        async sendRequest(B, G) {
            let Z = await G(B);
            return wxB(G, Z, Q)
        }
    }
}
