var PuB = O(() => {
    Wu();
    Pn();
    HW();
    dN();
    QBA = h7(Tu);
    X00 = {
        name: "imdsMsi",
        async isAvailable(A) {
            let {
                scopes: Q,
                identityClient: B,
                getTokenOptions: G
            } = A, Z = wMA(Q);
            if (!Z) return QBA.info(`${Tu}: Unavailable. Multiple scopes are not supported.`), !1;
            if (process.env.AZURE_POD_IDENTITY_AUTHORITY_HOST) return !0;
            if (!B) throw Error("Missing IdentityClient");
            let Y = yj3(Z);
            return iJ.withSpan("ManagedIdentityCredential-pingImdsEndpoint", G !== null && G !== void 0 ? G : {}, async (J) => {
                var X, I;
                Y.tracingOptions = J.tracingOptions;
                let W = gT(Y);
                W.timeout = ((X = J.requestOptions) === null || X === void 0 ? void 0 : X.timeout) || 1000, W.allowInsecureConnection = !0;
                let K;
                try {
                    QBA.info(`${Tu}: Pinging the Azure IMDS endpoint`), K = await B.sendRequest(W)
                } catch (V) {
                    if (BB1(V)) QBA.verbose(`${Tu}: Caught error ${V.name}: ${V.message}`);
                    return QBA.info(`${Tu}: The Azure IMDS endpoint is unavailable`), !1
                }
                if (K.status === 403) {
                    if ((I = K.bodyAsText) === null || I === void 0 ? void 0 : I.includes("unreachable")) return QBA.info(`${Tu}: The Azure IMDS endpoint is unavailable`), QBA.info(`${Tu}: ${K.bodyAsText}`), !1
                }
                return QBA.info(`${Tu}: The Azure IMDS endpoint is available`), !0
            })
        }
    }
});

