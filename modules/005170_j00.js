class j00 {
    constructor(A) {
        if (A === null || A === void 0 ? void 0 : A.tenantId) Qw(Pu, A === null || A === void 0 ? void 0 : A.tenantId), this.tenantId = A === null || A === void 0 ? void 0 : A.tenantId;
        this.additionallyAllowedTenantIds = Bw(A === null || A === void 0 ? void 0 : A.additionallyAllowedTenants), this.timeout = A === null || A === void 0 ? void 0 : A.processTimeoutInMs
    }
    async getToken(A, Q = {}) {
        let B = gC(this.tenantId, Q, this.additionallyAllowedTenantIds);
        if (B) Qw(Pu, B);
        let G;
        if (typeof A === "string") G = [A];
        else G = A;
        return Pu.getToken.info(`Using the scopes ${A}`), iJ.withSpan(`${this.constructor.name}.getToken`, Q, async () => {
            var Z, Y, J, X;
            try {
                G.forEach((V) => {
                    eXA(V, Pu)
                });
                let I = await ImB.getAzdAccessToken(G, B, this.timeout),
                    W = ((Z = I.stderr) === null || Z === void 0 ? void 0 : Z.match("not logged in, run `azd login` to login")) || ((Y = I.stderr) === null || Y === void 0 ? void 0 : Y.match("not logged in, run `azd auth login` to login"));
                if (((J = I.stderr) === null || J === void 0 ? void 0 : J.match("azd:(.*)not found")) || ((X = I.stderr) === null || X === void 0 ? void 0 : X.startsWith("'azd' is not recognized")) || I.error && I.error.code === "ENOENT") {
                    let V = new F4("Azure Developer CLI couldn't be found. To mitigate this issue, see the troubleshooting guidelines at https://aka.ms/azsdk/js/identity/azdevclicredential/troubleshoot.");
                    throw Pu.getToken.info(UG(A, V)), V
                }
                if (W) {
                    let V = new F4("Please run 'azd auth login' from a command prompt to authenticate before using this credential. For more information, see the troubleshooting guidelines at https://aka.ms/azsdk/js/identity/azdevclicredential/troubleshoot.");
                    throw Pu.getToken.info(UG(A, V)), V
                }
                try {
                    let V = JSON.parse(I.stdout);
                    return Pu.getToken.info(cH(A)), {
                        token: V.token,
                        expiresOnTimestamp: new Date(V.expiresOn).getTime(),
                        tokenType: "Bearer"
                    }
                } catch (V) {
                    if (I.stderr) throw new F4(I.stderr);
                    throw V
                }
            } catch (I) {
                let W = I.name === "CredentialUnavailableError" ? I : new F4(I.message || "Unknown error while trying to retrieve the access token");
                throw Pu.getToken.info(UG(A, W)), W
            }
        })
    }
}
