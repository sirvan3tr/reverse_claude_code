class sn {
    static deserializeJSONBlob(A) {
        return !A ? {} : JSON.parse(A)
    }
    static deserializeAccounts(A) {
        let Q = {};
        if (A) Object.keys(A).map(function(B) {
            let G = A[B],
                Z = {
                    homeAccountId: G.home_account_id,
                    environment: G.environment,
                    realm: G.realm,
                    localAccountId: G.local_account_id,
                    username: G.username,
                    authorityType: G.authority_type,
                    name: G.name,
                    clientInfo: G.client_info,
                    lastModificationTime: G.last_modification_time,
                    lastModificationApp: G.last_modification_app,
                    tenantProfiles: G.tenantProfiles?.map((J) => {
                        return JSON.parse(J)
                    }),
                    lastUpdatedAt: Date.now().toString()
                },
                Y = new MK;
            TQA.toObject(Y, Z), Q[B] = Y
        });
        return Q
    }
    static deserializeIdTokens(A) {
        let Q = {};
        if (A) Object.keys(A).map(function(B) {
            let G = A[B],
                Z = {
                    homeAccountId: G.home_account_id,
                    environment: G.environment,
                    credentialType: G.credential_type,
                    clientId: G.client_id,
                    secret: G.secret,
                    realm: G.realm,
                    lastUpdatedAt: Date.now().toString()
                };
            Q[B] = Z
        });
        return Q
    }
    static deserializeAccessTokens(A) {
        let Q = {};
        if (A) Object.keys(A).map(function(B) {
            let G = A[B],
                Z = {
                    homeAccountId: G.home_account_id,
                    environment: G.environment,
                    credentialType: G.credential_type,
                    clientId: G.client_id,
                    secret: G.secret,
                    realm: G.realm,
                    target: G.target,
                    cachedAt: G.cached_at,
                    expiresOn: G.expires_on,
                    extendedExpiresOn: G.extended_expires_on,
                    refreshOn: G.refresh_on,
                    keyId: G.key_id,
                    tokenType: G.token_type,
                    requestedClaims: G.requestedClaims,
                    requestedClaimsHash: G.requestedClaimsHash,
                    userAssertionHash: G.userAssertionHash,
                    lastUpdatedAt: Date.now().toString()
                };
            Q[B] = Z
        });
        return Q
    }
    static deserializeRefreshTokens(A) {
        let Q = {};
        if (A) Object.keys(A).map(function(B) {
            let G = A[B],
                Z = {
                    homeAccountId: G.home_account_id,
                    environment: G.environment,
                    credentialType: G.credential_type,
                    clientId: G.client_id,
                    secret: G.secret,
                    familyId: G.family_id,
                    target: G.target,
                    realm: G.realm,
                    lastUpdatedAt: Date.now().toString()
                };
            Q[B] = Z
        });
        return Q
    }
    static deserializeAppMetadata(A) {
        let Q = {};
        if (A) Object.keys(A).map(function(B) {
            let G = A[B];
            Q[B] = {
                clientId: G.client_id,
                environment: G.environment,
                familyId: G.family_id
            }
        });
        return Q
    }
    static deserializeAllCache(A) {
        return {
            accounts: A.Account ? this.deserializeAccounts(A.Account) : {},
            idTokens: A.IdToken ? this.deserializeIdTokens(A.IdToken) : {},
            accessTokens: A.AccessToken ? this.deserializeAccessTokens(A.AccessToken) : {},
            refreshTokens: A.RefreshToken ? this.deserializeRefreshTokens(A.RefreshToken) : {},
            appMetadata: A.AppMetadata ? this.deserializeAppMetadata(A.AppMetadata) : {}
        }
    }
}
