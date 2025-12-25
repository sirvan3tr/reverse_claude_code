class t0A {
    static serializeJSONBlob(A) {
        return JSON.stringify(A)
    }
    static serializeAccounts(A) {
        let Q = {};
        return Object.keys(A).map(function(B) {
            let G = A[B];
            Q[B] = {
                home_account_id: G.homeAccountId,
                environment: G.environment,
                realm: G.realm,
                local_account_id: G.localAccountId,
                username: G.username,
                authority_type: G.authorityType,
                name: G.name,
                client_info: G.clientInfo,
                last_modification_time: G.lastModificationTime,
                last_modification_app: G.lastModificationApp,
                tenantProfiles: G.tenantProfiles?.map((Z) => {
                    return JSON.stringify(Z)
                })
            }
        }), Q
    }
    static serializeIdTokens(A) {
        let Q = {};
        return Object.keys(A).map(function(B) {
            let G = A[B];
            Q[B] = {
                home_account_id: G.homeAccountId,
                environment: G.environment,
                credential_type: G.credentialType,
                client_id: G.clientId,
                secret: G.secret,
                realm: G.realm
            }
        }), Q
    }
    static serializeAccessTokens(A) {
        let Q = {};
        return Object.keys(A).map(function(B) {
            let G = A[B];
            Q[B] = {
                home_account_id: G.homeAccountId,
                environment: G.environment,
                credential_type: G.credentialType,
                client_id: G.clientId,
                secret: G.secret,
                realm: G.realm,
                target: G.target,
                cached_at: G.cachedAt,
                expires_on: G.expiresOn,
                extended_expires_on: G.extendedExpiresOn,
                refresh_on: G.refreshOn,
                key_id: G.keyId,
                token_type: G.tokenType,
                requestedClaims: G.requestedClaims,
                requestedClaimsHash: G.requestedClaimsHash,
                userAssertionHash: G.userAssertionHash
            }
        }), Q
    }
    static serializeRefreshTokens(A) {
        let Q = {};
        return Object.keys(A).map(function(B) {
            let G = A[B];
            Q[B] = {
                home_account_id: G.homeAccountId,
                environment: G.environment,
                credential_type: G.credentialType,
                client_id: G.clientId,
                secret: G.secret,
                family_id: G.familyId,
                target: G.target,
                realm: G.realm
            }
        }), Q
    }
    static serializeAppMetadata(A) {
        let Q = {};
        return Object.keys(A).map(function(B) {
            let G = A[B];
            Q[B] = {
                client_id: G.clientId,
                environment: G.environment,
                family_id: G.familyId
            }
        }), Q
    }
    static serializeAllCache(A) {
        return {
            Account: this.serializeAccounts(A.accounts),
            IdToken: this.serializeIdTokens(A.idTokens),
            AccessToken: this.serializeAccessTokens(A.accessTokens),
            RefreshToken: this.serializeRefreshTokens(A.refreshTokens),
            AppMetadata: this.serializeAppMetadata(A.appMetadata)
        }
    }
}
