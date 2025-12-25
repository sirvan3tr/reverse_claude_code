function g00(A, Q, B) {
    let {
        abortSignal: G,
        tracingOptions: Z
    } = B || {}, Y = HMA();
    Y.addPolicy($MA({
        credential: A,
        scopes: Q
    }));
    async function J() {
        var X;
        let W = (X = (await Y.sendRequest({
            sendRequest: (K) => Promise.resolve({
                request: K,
                status: 200,
                headers: K.headers
            })
        }, gT({
            url: "https://example.com",
            abortSignal: G,
            tracingOptions: Z
        }))).headers.get("authorization")) === null || X === void 0 ? void 0 : X.split(" ")[1];
        if (!W) throw Error("Failed to get access token");
        return W
    }
    return J
}
