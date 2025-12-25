var Wy = U((Vt4) => {
    var es4 = bG(),
        At4 = Jy(),
        Qt4 = uEQ(),
        Iy = CY(),
        bCQ = void 0;

    function Bt4(A) {
        if (A === void 0) return !0;
        return typeof A === "string" && A.length <= 50
    }

    function Gt4(A) {
        let Q = es4.normalizeProvider(A.userAgentAppId ?? bCQ),
            {
                customUserAgent: B
            } = A;
        return Object.assign(A, {
            customUserAgent: typeof B === "string" ? [
                [B]
            ] : B,
            userAgentAppId: async () => {
                let G = await Q();
                if (!Bt4(G)) {
                    let Z = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console : A.logger;
                    if (typeof G !== "string") Z?.warn("userAgentAppId must be a string or undefined.");
                    else if (G.length > 50) Z?.warn("The provided userAgentAppId exceeds the maximum length of 50 characters.")
                }
                return G
            }
        })
    }
    var Zt4 = /\d{12}\.ddb/;
    async function Yt4(A, Q, B) {
        if (B.request?.headers?.["smithy-protocol"] === "rpc-v2-cbor") Iy.setFeature(A, "PROTOCOL_RPC_V2_CBOR", "M");
        if (typeof Q.retryStrategy === "function") {
            let Y = await Q.retryStrategy();
            if (typeof Y.acquireInitialRetryToken === "function")
                if (Y.constructor?.name?.includes("Adaptive")) Iy.setFeature(A, "RETRY_MODE_ADAPTIVE", "F");
                else Iy.setFeature(A, "RETRY_MODE_STANDARD", "E");
            else Iy.setFeature(A, "RETRY_MODE_LEGACY", "D")
        }
        if (typeof Q.accountIdEndpointMode === "function") {
            let Y = A.endpointV2;
            if (String(Y?.url?.hostname).match(Zt4)) Iy.setFeature(A, "ACCOUNT_ID_ENDPOINT", "O");
            switch (await Q.accountIdEndpointMode?.()) {
                case "disabled":
                    Iy.setFeature(A, "ACCOUNT_ID_MODE_DISABLED", "Q");
                    break;
                case "preferred":
                    Iy.setFeature(A, "ACCOUNT_ID_MODE_PREFERRED", "P");
                    break;
                case "required":
                    Iy.setFeature(A, "ACCOUNT_ID_MODE_REQUIRED", "R");
                    break
            }
        }
        let Z = A.__smithy_context?.selectedHttpAuthScheme?.identity;
        if (Z?.$source) {
            let Y = Z;
            if (Y.accountId) Iy.setFeature(A, "RESOLVED_ACCOUNT_ID", "T");
            for (let [J, X] of Object.entries(Y.$source ?? {})) Iy.setFeature(A, J, X)
        }
    }
    var yCQ = "user-agent",
        hj1 = "x-amz-user-agent",
        vCQ = " ",
        gj1 = "/",
        Jt4 = /[^!$%&'*+\-.^_`|~\w]/g,
        Xt4 = /[^!$%&'*+\-.^_`|~\w#]/g,
        kCQ = "-",
        It4 = 1024;

    function Wt4(A) {
        let Q = "";
        for (let B in A) {
            let G = A[B];
            if (Q.length + G.length + 1 <= It4) {
                if (Q.length) Q += "," + G;
                else Q += G;
                continue
            }
            break
        }
        return Q
    }
    var fCQ = (A) => (Q, B) => async (G) => {
        let {
            request: Z
        } = G;
        if (!Qt4.HttpRequest.isInstance(Z)) return Q(G);
        let {
            headers: Y
        } = Z, J = B?.userAgent?.map(mlA) || [], X = (await A.defaultUserAgentProvider()).map(mlA);
        await Yt4(B, A, G);
        let I = B;
        X.push(`m/${Wt4(Object.assign({},B.__smithy_context?.features,I.__aws_sdk_context?.features))}`);
        let W = A?.customUserAgent?.map(mlA) || [],
            K = await A.userAgentAppId();
        if (K) X.push(mlA(["app", `${K}`]));
        let V = At4.getUserAgentPrefix(),
            H = (V ? [V] : []).concat([...X, ...J, ...W]).join(vCQ),
            D = [...X.filter((F) => F.startsWith("aws-sdk-")), ...W].join(vCQ);
        if (A.runtime !== "browser") {
            if (D) Y[hj1] = Y[hj1] ? `${Y[yCQ]} ${D}` : D;
            Y[yCQ] = H
        } else Y[hj1] = H;
        return Q({
            ...G,
            request: Z
        })
    }, mlA = (A) => {
        let Q = A[0].split(gj1).map((J) => J.replace(Jt4, kCQ)).join(gj1),
            B = A[1]?.replace(Xt4, kCQ),
            G = Q.indexOf(gj1),
            Z = Q.substring(0, G),
            Y = Q.substring(G + 1);
        if (Z === "api") Y = Y.toLowerCase();
        return [Z, Y, B].filter((J) => J && J.length > 0).reduce((J, X, I) => {
            switch (I) {
                case 0:
                    return X;
                case 1:
                    return `${J}/${X}`;
                default:
                    return `${J}#${X}`
            }
        }, "")
    }, hCQ = {
        name: "getUserAgentMiddleware",
        step: "build",
        priority: "low",
        tags: ["SET_USER_AGENT", "USER_AGENT"],
        override: !0
    }, Kt4 = (A) => ({
        applyToStack: (Q) => {
            Q.add(fCQ(A), hCQ)
        }
    });
    Vt4.DEFAULT_UA_APP_ID = bCQ;
    Vt4.getUserAgentMiddlewareOptions = hCQ;
    Vt4.getUserAgentPlugin = Kt4;
    Vt4.resolveUserAgentConfig = Gt4;
    Vt4.userAgentMiddleware = fCQ
});
