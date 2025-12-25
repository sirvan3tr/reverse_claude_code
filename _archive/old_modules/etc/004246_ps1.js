var ps1 = U((TPB) => {
    Object.defineProperty(TPB, "__esModule", {
        value: !0
    });
    TPB.AwsRequestSigner = void 0;
    var _PB = nJA(),
        RPB = "AWS4-HMAC-SHA256",
        Cz3 = "aws4_request";
    class jPB {
        constructor(A, Q) {
            this.getCredentials = A, this.region = Q, this.crypto = (0, _PB.createCrypto)()
        }
        async getRequestOptions(A) {
            if (!A.url) throw Error('"url" is required in "amzOptions"');
            let Q = typeof A.data === "object" ? JSON.stringify(A.data) : A.data,
                B = A.url,
                G = A.method || "GET",
                Z = A.body || Q,
                Y = A.headers,
                J = await this.getCredentials(),
                X = new URL(B),
                I = await Uz3({
                    crypto: this.crypto,
                    host: X.host,
                    canonicalUri: X.pathname,
                    canonicalQuerystring: X.search.substr(1),
                    method: G,
                    region: this.region,
                    securityCredentials: J,
                    requestPayload: Z,
                    additionalAmzHeaders: Y
                }),
                W = Object.assign(I.amzDate ? {
                    "x-amz-date": I.amzDate
                } : {}, {
                    Authorization: I.authorizationHeader,
                    host: X.host
                }, Y || {});
            if (J.token) Object.assign(W, {
                "x-amz-security-token": J.token
            });
            let K = {
                url: B,
                method: G,
                headers: W
            };
            if (typeof Z < "u") K.body = Z;
            return K
        }
    }
    TPB.AwsRequestSigner = jPB;
    async function sOA(A, Q, B) {
        return await A.signWithHmacSha256(Q, B)
    }
    async function $z3(A, Q, B, G, Z) {
        let Y = await sOA(A, `AWS4${Q}`, B),
            J = await sOA(A, Y, G),
            X = await sOA(A, J, Z);
        return await sOA(A, X, "aws4_request")
    }
    async function Uz3(A) {
        let Q = A.additionalAmzHeaders || {},
            B = A.requestPayload || "",
            G = A.host.split(".")[0],
            Z = new Date,
            Y = Z.toISOString().replace(/[-:]/g, "").replace(/\.[0-9]+/, ""),
            J = Z.toISOString().replace(/[-]/g, "").replace(/T.*/, ""),
            X = {};
        if (Object.keys(Q).forEach((N) => {
                X[N.toLowerCase()] = Q[N]
            }), A.securityCredentials.token) X["x-amz-security-token"] = A.securityCredentials.token;
        let I = Object.assign({
                host: A.host
            }, X.date ? {} : {
                "x-amz-date": Y
            }, X),
            W = "",
            K = Object.keys(I).sort();
        K.forEach((N) => {
            W += `${N}:${I[N]}
`
        });
        let V = K.join(";"),
            H = await A.crypto.sha256DigestHex(B),
            D = `${A.method}
${A.canonicalUri}
${A.canonicalQuerystring}
${W}
${V}
${H}`,
            F = `${J}/${A.region}/${G}/${Cz3}`,
            E = `${RPB}
${Y}
${F}
` + await A.crypto.sha256DigestHex(D),
            z = await $z3(A.crypto, A.securityCredentials.secretAccessKey, J, A.region, G),
            $ = await sOA(A.crypto, z, E),
            L = `${RPB} Credential=${A.securityCredentials.accessKeyId}/${F}, SignedHeaders=${V}, Signature=${(0,_PB.fromArrayBufferToHex)($)}`;
        return {
            amzDate: X.date ? void 0 : Y,
            authorizationHeader: L,
            canonicalQuerystring: A.canonicalQuerystring
        }
    }
});
