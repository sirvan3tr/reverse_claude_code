class k00 {
    constructor(A, Q, B, G = {}) {
        if (!A) throw new F4("ClientSecretCredential: tenantId is a required parameter. To troubleshoot, visit https://aka.ms/azsdk/js/identity/serviceprincipalauthentication/troubleshoot.");
        if (!Q) throw new F4("ClientSecretCredential: clientId is a required parameter. To troubleshoot, visit https://aka.ms/azsdk/js/identity/serviceprincipalauthentication/troubleshoot.");
        if (!B) throw new F4("ClientSecretCredential: clientSecret is a required parameter. To troubleshoot, visit https://aka.ms/azsdk/js/identity/serviceprincipalauthentication/troubleshoot.");
        this.clientSecret = B, this.tenantId = A, this.additionallyAllowedTenantIds = Bw(G === null || G === void 0 ? void 0 : G.additionallyAllowedTenants), this.msalClient = Za(Q, A, Object.assign(Object.assign({}, G), {
            logger: NmB,
            tokenCredentialOptions: G
        }))
    }
    async getToken(A, Q = {}) {
        return iJ.withSpan(`${this.constructor.name}.getToken`, Q, async (B) => {
            B.tenantId = gC(this.tenantId, B, this.additionallyAllowedTenantIds, NmB);
            let G = s21(A);
            return this.msalClient.getTokenByClientSecret(G, this.clientSecret, B)
        })
    }
}
