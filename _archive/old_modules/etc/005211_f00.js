class f00 {
    constructor(A) {
        this._credential = void 0;
        let Q = uQ1(jT3).assigned.join(", ");
        xu.info(`Found the following environment variables: ${Q}`);
        let B = process.env.AZURE_TENANT_ID,
            G = process.env.AZURE_CLIENT_ID,
            Z = process.env.AZURE_CLIENT_SECRET,
            Y = TT3(),
            J = PT3(),
            X = Object.assign(Object.assign({}, A), {
                additionallyAllowedTenantIds: Y,
                sendCertificateChain: J
            });
        if (B) Qw(xu, B);
        if (B && G && Z) {
            xu.info(`Invoking ClientSecretCredential with tenant ID: ${B}, clientId: ${G} and clientSecret: [REDACTED]`), this._credential = new k00(B, G, Z, X);
            return
        }
        let I = process.env.AZURE_CLIENT_CERTIFICATE_PATH,
            W = process.env.AZURE_CLIENT_CERTIFICATE_PASSWORD;
        if (B && G && I) {
            xu.info(`Invoking ClientCertificateCredential with tenant ID: ${B}, clientId: ${G} and certificatePath: ${I}`), this._credential = new v00(B, G, {
                certificatePath: I,
                certificatePassword: W
            }, X);
            return
        }
        let K = process.env.AZURE_USERNAME,
            V = process.env.AZURE_PASSWORD;
        if (B && G && K && V) xu.info(`Invoking UsernamePasswordCredential with tenant ID: ${B}, clientId: ${G} and username: ${K}`), xu.warning("Environment is configured to use username and password authentication. This authentication method is deprecated, as it doesn't support multifactor authentication (MFA). Use a more secure credential. For more details, see https://aka.ms/azsdk/identity/mfa."), this._credential = new b00(B, G, K, V, X)
    }
    async getToken(A, Q = {}) {
        return iJ.withSpan(`${e21}.getToken`, Q, async (B) => {
            if (this._credential) try {
                let G = await this._credential.getToken(A, B);
                return xu.getToken.info(cH(A)), G
            } catch (G) {
                let Z = new GMA(400, {
                    error: `${e21} authentication failed. To troubleshoot, visit https://aka.ms/azsdk/js/identity/environmentcredential/troubleshoot.`,
                    error_description: G.message.toString().split("More details:").join("")
                });
                throw xu.getToken.info(UG(A, Z)), Z
            }
            throw new F4(`${e21} is unavailable. No underlying credential could be used. To troubleshoot, visit https://aka.ms/azsdk/js/identity/environmentcredential/troubleshoot.`)
        })
    }
}
