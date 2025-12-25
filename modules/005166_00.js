class _00 {
    constructor(A) {
        if (A === null || A === void 0 ? void 0 : A.tenantId) Qw(DR, A === null || A === void 0 ? void 0 : A.tenantId), this.tenantId = A === null || A === void 0 ? void 0 : A.tenantId;
        if (A === null || A === void 0 ? void 0 : A.subscription) R00(DR, A === null || A === void 0 ? void 0 : A.subscription), this.subscription = A === null || A === void 0 ? void 0 : A.subscription;
        this.additionallyAllowedTenantIds = Bw(A === null || A === void 0 ? void 0 : A.additionallyAllowedTenants), this.timeout = A === null || A === void 0 ? void 0 : A.processTimeoutInMs
    }
    async getToken(A, Q = {}) {
        let B = gC(this.tenantId, Q, this.additionallyAllowedTenantIds);
        if (B) Qw(DR, B);
        if (this.subscription) R00(DR, this.subscription);
        let G = typeof A === "string" ? A : A[0];
        return DR.getToken.info(`Using the scope ${G}`), iJ.withSpan(`${this.constructor.name}.getToken`, Q, async () => {
            var Z, Y, J, X;
            try {
                eXA(G, DR);
                let I = t21(G),
                    W = await JmB.getAzureCliAccessToken(I, B, this.subscription, this.timeout),
                    K = (Z = W.stderr) === null || Z === void 0 ? void 0 : Z.match("(.*)az login --scope(.*)"),
                    V = ((Y = W.stderr) === null || Y === void 0 ? void 0 : Y.match("(.*)az login(.*)")) && !K;
                if (((J = W.stderr) === null || J === void 0 ? void 0 : J.match("az:(.*)not found")) || ((X = W.stderr) === null || X === void 0 ? void 0 : X.startsWith("'az' is not recognized"))) {
                    let D = new F4("Azure CLI could not be found. Please visit https://aka.ms/azure-cli for installation instructions and then, once installed, authenticate to your Azure account using 'az login'.");
                    throw DR.getToken.info(UG(A, D)), D
                }
                if (V) {
                    let D = new F4("Please run 'az login' from a command prompt to authenticate before using this credential.");
                    throw DR.getToken.info(UG(A, D)), D
                }
                try {
                    let D = W.stdout,
                        F = this.parseRawResponse(D);
                    return DR.getToken.info(cH(A)), F
                } catch (D) {
                    if (W.stderr) throw new F4(W.stderr);
                    throw D
                }
            } catch (I) {
                let W = I.name === "CredentialUnavailableError" ? I : new F4(I.message || "Unknown error while trying to retrieve the access token");
                throw DR.getToken.info(UG(A, W)), W
            }
        })
    }
    parseRawResponse(A) {
        let Q = JSON.parse(A),
            B = Q.accessToken,
            G = Number.parseInt(Q.expires_on, 10) * 1000;
        if (!isNaN(G)) return DR.getToken.info("expires_on is available and is valid, using it"), {
            token: B,
            expiresOnTimestamp: G,
            tokenType: "Bearer"
        };
        if (G = new Date(Q.expiresOn).getTime(), isNaN(G)) throw new F4(`Unexpected response from Azure CLI when getting token. Expected "expiresOn" to be a RFC3339 date string. Got: "${Q.expiresOn}"`);
        return {
            token: B,
            expiresOnTimestamp: G,
            tokenType: "Bearer"
        }
    }
}
