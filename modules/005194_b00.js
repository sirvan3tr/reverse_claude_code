class b00 {
    constructor(A, Q, B, G, Z = {}) {
        if (!A) throw new F4("UsernamePasswordCredential: tenantId is a required parameter. To troubleshoot, visit https://aka.ms/azsdk/js/identity/usernamepasswordcredential/troubleshoot.");
        if (!Q) throw new F4("UsernamePasswordCredential: clientId is a required parameter. To troubleshoot, visit https://aka.ms/azsdk/js/identity/usernamepasswordcredential/troubleshoot.");
        if (!B) throw new F4("UsernamePasswordCredential: username is a required parameter. To troubleshoot, visit https://aka.ms/azsdk/js/identity/usernamepasswordcredential/troubleshoot.");
        if (!G) throw new F4("UsernamePasswordCredential: password is a required parameter. To troubleshoot, visit https://aka.ms/azsdk/js/identity/usernamepasswordcredential/troubleshoot.");
        this.tenantId = A, this.additionallyAllowedTenantIds = Bw(Z === null || Z === void 0 ? void 0 : Z.additionallyAllowedTenants), this.username = B, this.password = G, this.msalClient = Za(Q, this.tenantId, Object.assign(Object.assign({}, Z), {
            tokenCredentialOptions: Z !== null && Z !== void 0 ? Z : {}
        }))
    }
    async getToken(A, Q = {}) {
        return iJ.withSpan(`${this.constructor.name}.getToken`, Q, async (B) => {
            B.tenantId = gC(this.tenantId, B, this.additionallyAllowedTenantIds, _T3);
            let G = s21(A);
            return this.msalClient.getTokenByUsernamePassword(G, this.username, this.password, B)
        })
    }
}
