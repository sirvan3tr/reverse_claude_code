class ov {
    constructor(A) {
        this.config = kkB(A || {}), this.logger = new Jw(this.config.system.loggerOptions, d21, iT);
        let Q = {
            canonicalAuthority: c0.DEFAULT_AUTHORITY
        };
        if (!ov.nodeStorage) ov.nodeStorage = new dQA(this.logger, this.config.managedIdentityId.id, MXA, Q);
        this.networkClient = this.config.system.networkClient, this.cryptoProvider = new _u;
        let B = {
            protocolMode: Bz.AAD,
            knownAuthorities: [A10],
            cloudDiscoveryMetadata: "",
            authorityMetadata: ""
        };
        this.fakeAuthority = new OV(A10, this.networkClient, ov.nodeStorage, B, this.logger, this.cryptoProvider.createNewGuid(), void 0, !0), this.fakeClientCredentialClient = new lQA({
            authOptions: {
                clientId: this.config.managedIdentityId.id,
                authority: this.fakeAuthority
            }
        }), this.managedIdentityClient = new ju(this.logger, ov.nodeStorage, this.networkClient, this.cryptoProvider, this.config.disableInternalRetries), this.hashUtils = new mQA
    }
    async acquireToken(A) {
        if (!A.resource) throw zZ(_XA.urlEmptyError);
        let Q = {
            forceRefresh: A.forceRefresh,
            resource: A.resource.replace("/.default", ""),
            scopes: [A.resource.replace("/.default", "")],
            authority: this.fakeAuthority.canonicalAuthority,
            correlationId: this.cryptoProvider.createNewGuid(),
            claims: A.claims,
            clientCapabilities: this.config.clientCapabilities
        };
        if (Q.forceRefresh) return this.acquireTokenFromManagedIdentity(Q, this.config.managedIdentityId, this.fakeAuthority);
        let [B, G] = await this.fakeClientCredentialClient.getCachedAuthenticationResult(Q, this.config, this.cryptoProvider, this.fakeAuthority, ov.nodeStorage);
        if (Q.claims) {
            let Z = this.managedIdentityClient.getManagedIdentitySource();
            if (B && jj3.includes(Z)) {
                let Y = this.hashUtils.sha256(B.accessToken).toString(zF.HEX);
                Q.revokedTokenSha256Hash = Y
            }
            return this.acquireTokenFromManagedIdentity(Q, this.config.managedIdentityId, this.fakeAuthority)
        }
        if (B) {
            if (G === cZ.PROACTIVELY_REFRESHED) {
                this.logger.info("ClientCredentialClient:getCachedAuthenticationResult - Cached access token's refreshOn property has been exceeded'. It's not expired, but must be refreshed.");
                let Z = !0;
                await this.acquireTokenFromManagedIdentity(Q, this.config.managedIdentityId, this.fakeAuthority, Z)
            }
            return B
        } else return this.acquireTokenFromManagedIdentity(Q, this.config.managedIdentityId, this.fakeAuthority)
    }
    async acquireTokenFromManagedIdentity(A, Q, B, G) {
        return this.managedIdentityClient.sendManagedIdentityTokenRequest(A, Q, B, G)
    }
    getManagedIdentitySource() {
        return ju.sourceName || this.managedIdentityClient.getManagedIdentitySource()
    }
}
