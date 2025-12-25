function $MA(A) {
    var Q, B, G;
    let {
        credential: Z,
        scopes: Y,
        challengeCallbacks: J
    } = A, X = A.logger || Iu, I = {
        authorizeRequest: (B = (Q = J === null || J === void 0 ? void 0 : J.authorizeRequest) === null || Q === void 0 ? void 0 : Q.bind(J)) !== null && B !== void 0 ? B : CU3,
        authorizeRequestOnChallenge: (G = J === null || J === void 0 ? void 0 : J.authorizeRequestOnChallenge) === null || G === void 0 ? void 0 : G.bind(J)
    }, W = Z ? eyB(Z) : () => Promise.resolve(null);
    return {
        name: ZvB,
        async sendRequest(K, V) {
            if (!K.url.toLowerCase().startsWith("https://")) throw Error("Bearer token authentication is not permitted for non-TLS protected (non-https) URLs.");
            await I.authorizeRequest({
                scopes: Array.isArray(Y) ? Y : [Y],
                request: K,
                getAccessToken: W,
                logger: X
            });
            let H, D, F;
            if ([H, D] = await XB1(K, V), QvB(H)) {
                let E = GvB(H.headers.get("WWW-Authenticate"));
                if (E) {
                    let z;
                    try {
                        z = atob(E)
                    } catch ($) {
                        return X.warning(`The WWW-Authenticate header contains "claims" that cannot be parsed. Unable to perform the Continuous Access Evaluation authentication flow. Unparsable claims: ${E}`), H
                    }
                    if (F = await BvB({
                            scopes: Array.isArray(Y) ? Y : [Y],
                            response: H,
                            request: K,
                            getAccessToken: W,
                            logger: X
                        }, z), F)[H, D] = await XB1(K, V)
                } else if (I.authorizeRequestOnChallenge) {
                    if (F = await I.authorizeRequestOnChallenge({
                            scopes: Array.isArray(Y) ? Y : [Y],
                            request: K,
                            response: H,
                            getAccessToken: W,
                            logger: X
                        }), F)[H, D] = await XB1(K, V);
                    if (QvB(H)) {
                        if (E = GvB(H.headers.get("WWW-Authenticate")), E) {
                            let z;
                            try {
                                z = atob(E)
                            } catch ($) {
                                return X.warning(`The WWW-Authenticate header contains "claims" that cannot be parsed. Unable to perform the Continuous Access Evaluation authentication flow. Unparsable claims: ${E}`), H
                            }
                            if (F = await BvB({
                                    scopes: Array.isArray(Y) ? Y : [Y],
                                    response: H,
                                    request: K,
                                    getAccessToken: W,
                                    logger: X
                                }, z), F)[H, D] = await XB1(K, V)
                        }
                    }
                }
            }
            if (D) throw D;
            else return H
        }
    }
}

