var Ts1 = U((IPB) => {
    Object.defineProperty(IPB, "__esModule", {
        value: !0
    });
    IPB.OAuthClientAuthHandler = void 0;
    IPB.getErrorFromOAuthErrorResponse = rE3;
    var JPB = LA("querystring"),
        aE3 = nJA(),
        oE3 = ["PUT", "POST", "PATCH"];
    class XPB {
        constructor(A) {
            this.clientAuthentication = A, this.crypto = (0, aE3.createCrypto)()
        }
        applyClientAuthenticationOptions(A, Q) {
            if (this.injectAuthenticatedHeaders(A, Q), !Q) this.injectAuthenticatedRequestBody(A)
        }
        injectAuthenticatedHeaders(A, Q) {
            var B;
            if (Q) A.headers = A.headers || {}, Object.assign(A.headers, {
                Authorization: `Bearer ${Q}}`
            });
            else if (((B = this.clientAuthentication) === null || B === void 0 ? void 0 : B.confidentialClientType) === "basic") {
                A.headers = A.headers || {};
                let G = this.clientAuthentication.clientId,
                    Z = this.clientAuthentication.clientSecret || "",
                    Y = this.crypto.encodeBase64StringUtf8(`${G}:${Z}`);
                Object.assign(A.headers, {
                    Authorization: `Basic ${Y}`
                })
            }
        }
        injectAuthenticatedRequestBody(A) {
            var Q;
            if (((Q = this.clientAuthentication) === null || Q === void 0 ? void 0 : Q.confidentialClientType) === "request-body") {
                let B = (A.method || "GET").toUpperCase();
                if (oE3.indexOf(B) !== -1) {
                    let G, Z = A.headers || {};
                    for (let Y in Z)
                        if (Y.toLowerCase() === "content-type" && Z[Y]) {
                            G = Z[Y].toLowerCase();
                            break
                        } if (G === "application/x-www-form-urlencoded") {
                        A.data = A.data || "";
                        let Y = JPB.parse(A.data);
                        Object.assign(Y, {
                            client_id: this.clientAuthentication.clientId,
                            client_secret: this.clientAuthentication.clientSecret || ""
                        }), A.data = JPB.stringify(Y)
                    } else if (G === "application/json") A.data = A.data || {}, Object.assign(A.data, {
                        client_id: this.clientAuthentication.clientId,
                        client_secret: this.clientAuthentication.clientSecret || ""
                    });
                    else throw Error(`${G} content-types are not supported with ${this.clientAuthentication.confidentialClientType} client authentication`)
                } else throw Error(`${B} HTTP method does not support ${this.clientAuthentication.confidentialClientType} client authentication`)
            }
        }
        static get RETRY_CONFIG() {
            return {
                retry: !0,
                retryConfig: {
                    httpMethodsToRetry: ["GET", "PUT", "POST", "HEAD", "OPTIONS", "DELETE"]
                }
            }
        }
    }
    IPB.OAuthClientAuthHandler = XPB;

    function rE3(A, Q) {
        let {
            error: B,
            error_description: G,
            error_uri: Z
        } = A, Y = `Error code ${B}`;
        if (typeof G < "u") Y += `: ${G}`;
        if (typeof Z < "u") Y += ` - ${Z}`;
        let J = Error(Y);
        if (Q) {
            let X = Object.keys(Q);
            if (Q.stack) X.push("stack");
            X.forEach((I) => {
                if (I !== "message") Object.defineProperty(J, I, {
                    value: Q[I],
                    writable: !1,
                    enumerable: !0
                })
            })
        }
        return J
    }
});
