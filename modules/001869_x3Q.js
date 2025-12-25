var x3Q = U((S3Q) => {
    Object.defineProperty(S3Q, "__esModule", {
        value: !0
    });
    var _3Q = CQ(),
        j3Q = Xh(),
        TD4 = DU(),
        OL1 = {
            include: {
                cookies: !0,
                data: !0,
                headers: !0,
                ip: !1,
                query_string: !0,
                url: !0,
                user: {
                    id: !0,
                    username: !0,
                    email: !0
                }
            },
            transactionNamingScheme: "methodPath"
        },
        T3Q = "RequestData",
        PD4 = (A = {}) => {
            let Q = _3Q.addRequestDataToEvent,
                B = {
                    ...OL1,
                    ...A,
                    include: {
                        method: !0,
                        ...OL1.include,
                        ...A.include,
                        user: A.include && typeof A.include.user === "boolean" ? A.include.user : {
                            ...OL1.include.user,
                            ...(A.include || {}).user
                        }
                    }
                };
            return {
                name: T3Q,
                setupOnce() {},
                processEvent(G, Z, Y) {
                    let {
                        transactionNamingScheme: J
                    } = B, {
                        sdkProcessingMetadata: X = {}
                    } = G, I = X.request;
                    if (!I) return G;
                    let W = X.requestDataOptionsFromExpressHandler || X.requestDataOptionsFromGCPWrapper || xD4(B),
                        K = Q(G, I, W);
                    if (G.type === "transaction" || J === "handler") return K;
                    let H = I._sentryTransaction;
                    if (H) {
                        let D = TD4.spanToJSON(H).description || "",
                            F = yD4(Y) === "sentry.javascript.nextjs" ? D.startsWith("/api") : J !== "path",
                            [E] = _3Q.extractPathForTransaction(I, {
                                path: !0,
                                method: F,
                                customRoute: D
                            });
                        K.transaction = E
                    }
                    return K
                }
            }
        },
        P3Q = j3Q.defineIntegration(PD4),
        SD4 = j3Q.convertIntegrationFnToClass(T3Q, P3Q);

    function xD4(A) {
        let {
            transactionNamingScheme: Q,
            include: {
                ip: B,
                user: G,
                ...Z
            }
        } = A, Y = [];
        for (let [X, I] of Object.entries(Z))
            if (I) Y.push(X);
        let J;
        if (G === void 0) J = !0;
        else if (typeof G === "boolean") J = G;
        else {
            let X = [];
            for (let [I, W] of Object.entries(G))
                if (W) X.push(I);
            J = X
        }
        return {
            include: {
                ip: B,
                user: J,
                request: Y.length !== 0 ? Y : void 0,
                transaction: Q
            }
        }
    }

    function yD4(A) {
        try {
            return A.getOptions()._metadata.sdk.name
        } catch (Q) {
            return
        }
    }
    S3Q.RequestData = SD4;
    S3Q.requestDataIntegration = P3Q
});
