function cyB(A = {}) {
    let Q = AB1(A.userAgentPrefix),
        B = new hv({
            additionalAllowedQueryParameters: A.additionalAllowedQueryParameters
        }),
        G = WU3();
    return {
        name: IU3,
        async sendRequest(Z, Y) {
            var J;
            if (!G) return Y(Z);
            let X = await Q,
                I = {
                    "http.url": B.sanitizeUrl(Z.url),
                    "http.method": Z.method,
                    "http.user_agent": X,
                    requestId: Z.requestId
                };
            if (X) I["http.user_agent"] = X;
            let {
                span: W,
                tracingContext: K
            } = (J = KU3(G, Z, I)) !== null && J !== void 0 ? J : {};
            if (!W || !K) return Y(Z);
            try {
                let V = await G.withContext(K, Y, Z);
                return HU3(W, V), V
            } catch (V) {
                throw VU3(W, V), V
            }
        }
    }
}

