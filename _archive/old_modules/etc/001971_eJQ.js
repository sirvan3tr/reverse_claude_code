var eJQ = U((tJQ) => {
    Object.defineProperty(tJQ, "__esModule", {
        value: !0
    });
    var zh = G6(),
        Qy = CQ(),
        opA = dCA(),
        iJQ = "HttpClient",
        d_4 = (A = {}) => {
            let Q = {
                failedRequestStatusCodes: [
                    [500, 599]
                ],
                failedRequestTargets: [/.*/],
                ...A
            };
            return {
                name: iJQ,
                setupOnce() {},
                setup(B) {
                    s_4(B, Q), t_4(B, Q)
                }
            }
        },
        nJQ = zh.defineIntegration(d_4),
        p_4 = zh.convertIntegrationFnToClass(iJQ, nJQ);

    function c_4(A, Q, B, G) {
        if (oJQ(A, B.status, B.url)) {
            let Z = e_4(Q, G),
                Y, J, X, I;
            if (sJQ())[{
                headers: Y,
                cookies: X
            }, {
                headers: J,
                cookies: I
            }] = [{
                cookieHeader: "Cookie",
                obj: Z
            }, {
                cookieHeader: "Set-Cookie",
                obj: B
            }].map(({
                cookieHeader: K,
                obj: V
            }) => {
                let H = n_4(V.headers),
                    D;
                try {
                    let F = H[K] || H[K.toLowerCase()] || void 0;
                    if (F) D = aJQ(F)
                } catch (F) {
                    opA.DEBUG_BUILD && Qy.logger.log(`Could not extract cookies from header ${K}`)
                }
                return {
                    headers: H,
                    cookies: D
                }
            });
            let W = rJQ({
                url: Z.url,
                method: Z.method,
                status: B.status,
                requestHeaders: Y,
                responseHeaders: J,
                requestCookies: X,
                responseCookies: I
            });
            zh.captureEvent(W)
        }
    }

    function l_4(A, Q, B, G) {
        if (oJQ(A, Q.status, Q.responseURL)) {
            let Z, Y, J;
            if (sJQ()) {
                try {
                    let I = Q.getResponseHeader("Set-Cookie") || Q.getResponseHeader("set-cookie") || void 0;
                    if (I) Y = aJQ(I)
                } catch (I) {
                    opA.DEBUG_BUILD && Qy.logger.log("Could not extract cookies from response headers")
                }
                try {
                    J = a_4(Q)
                } catch (I) {
                    opA.DEBUG_BUILD && Qy.logger.log("Could not extract headers from response")
                }
                Z = G
            }
            let X = rJQ({
                url: Q.responseURL,
                method: B,
                status: Q.status,
                requestHeaders: Z,
                responseHeaders: J,
                responseCookies: Y
            });
            zh.captureEvent(X)
        }
    }

    function i_4(A) {
        if (A) {
            let Q = A["Content-Length"] || A["content-length"];
            if (Q) return parseInt(Q, 10)
        }
        return
    }

    function aJQ(A) {
        return A.split("; ").reduce((Q, B) => {
            let [G, Z] = B.split("=");
            return Q[G] = Z, Q
        }, {})
    }

    function n_4(A) {
        let Q = {};
        return A.forEach((B, G) => {
            Q[G] = B
        }), Q
    }

    function a_4(A) {
        let Q = A.getAllResponseHeaders();
        if (!Q) return {};
        return Q.split(`\r
`).reduce((B, G) => {
            let [Z, Y] = G.split(": ");
            return B[Z] = Y, B
        }, {})
    }

    function o_4(A, Q) {
        return A.some((B) => {
            if (typeof B === "string") return Q.includes(B);
            return B.test(Q)
        })
    }

    function r_4(A, Q) {
        return A.some((B) => {
            if (typeof B === "number") return B === Q;
            return Q >= B[0] && Q <= B[1]
        })
    }

    function s_4(A, Q) {
        if (!Qy.supportsNativeFetch()) return;
        Qy.addFetchInstrumentationHandler((B) => {
            if (zh.getClient() !== A) return;
            let {
                response: G,
                args: Z
            } = B, [Y, J] = Z;
            if (!G) return;
            c_4(Q, Y, G, J)
        })
    }

    function t_4(A, Q) {
        if (!("XMLHttpRequest" in Qy.GLOBAL_OBJ)) return;
        Qy.addXhrInstrumentationHandler((B) => {
            if (zh.getClient() !== A) return;
            let G = B.xhr,
                Z = G[Qy.SENTRY_XHR_DATA_KEY];
            if (!Z) return;
            let {
                method: Y,
                request_headers: J
            } = Z;
            try {
                l_4(Q, G, Y, J)
            } catch (X) {
                opA.DEBUG_BUILD && Qy.logger.warn("Error while extracting response event form XHR response", X)
            }
        })
    }

    function oJQ(A, Q, B) {
        return r_4(A.failedRequestStatusCodes, Q) && o_4(A.failedRequestTargets, B) && !zh.isSentryRequestUrl(B, zh.getClient())
    }

    function rJQ(A) {
        let Q = `HTTP Client Error with status code: ${A.status}`,
            B = {
                message: Q,
                exception: {
                    values: [{
                        type: "Error",
                        value: Q
                    }]
                },
                request: {
                    url: A.url,
                    method: A.method,
                    headers: A.requestHeaders,
                    cookies: A.requestCookies
                },
                contexts: {
                    response: {
                        status_code: A.status,
                        headers: A.responseHeaders,
                        cookies: A.responseCookies,
                        body_size: i_4(A.responseHeaders)
                    }
                }
            };
        return Qy.addExceptionMechanism(B, {
            type: "http.client",
            handled: !1
        }), B
    }

    function e_4(A, Q) {
        if (!Q && A instanceof Request) return A;
        if (A instanceof Request && A.bodyUsed) return A;
        return new Request(A, Q)
    }

    function sJQ() {
        let A = zh.getClient();
        return A ? Boolean(A.getOptions().sendDefaultPii) : !1
    }
    tJQ.HttpClient = p_4;
    tJQ.httpClientIntegration = nJQ
});
