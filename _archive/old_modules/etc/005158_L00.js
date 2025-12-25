class L00 {
    constructor(A, Q, B, G = {}) {
        if (!A) throw new F4("ClientAssertionCredential: tenantId is a required parameter.");
        if (!Q) throw new F4("ClientAssertionCredential: clientId is a required parameter.");
        if (!B) throw new F4("ClientAssertionCredential: clientAssertion is a required parameter.");
        this.tenantId = A, this.additionallyAllowedTenantIds = Bw(G === null || G === void 0 ? void 0 : G.additionallyAllowedTenants), this.options = G, this.getAssertion = B, this.msalClient = Za(Q, A, Object.assign(Object.assign({}, G), {
            logger: AmB,
            tokenCredentialOptions: this.options
        }))
    }
    async getToken(A, Q = {}) {
        return iJ.withSpan(`${this.constructor.name}.getToken`, Q, async (B) => {
            B.tenantId = gC(this.tenantId, B, this.additionallyAllowedTenantIds, AmB);
            let G = Array.isArray(A) ? A : [A];
            return this.msalClient.getTokenByClientAssertion(G, this.getAssertion, B)
        })
    }
}
