class MK {
    static getAccountInfo(A) {
        return {
            homeAccountId: A.homeAccountId,
            environment: A.environment,
            tenantId: A.realm,
            username: A.username,
            localAccountId: A.localAccountId,
            loginHint: A.loginHint,
            name: A.name,
            nativeAccountId: A.nativeAccountId,
            authorityType: A.authorityType,
            tenantProfiles: new Map((A.tenantProfiles || []).map((Q) => {
                return [Q.tenantId, Q]
            })),
            dataBoundary: A.dataBoundary
        }
    }
    isSingleTenant() {
        return !this.tenantProfiles
    }
    static createAccount(A, Q, B) {
        let G = new MK;
        if (Q.authorityType === XR.Adfs) G.authorityType = AQA.ADFS_ACCOUNT_TYPE;
        else if (Q.protocolMode === Bz.OIDC) G.authorityType = AQA.GENERIC_ACCOUNT_TYPE;
        else G.authorityType = AQA.MSSTS_ACCOUNT_TYPE;
        let Z;
        if (A.clientInfo && B) {
            if (Z = TXA(A.clientInfo, B), Z.xms_tdbr) G.dataBoundary = Z.xms_tdbr === "EU" ? "EU" : "None"
        }
        G.clientInfo = A.clientInfo, G.homeAccountId = A.homeAccountId, G.nativeAccountId = A.nativeAccountId;
        let Y = A.environment || Q && Q.getPreferredCache();
        if (!Y) throw YQ(Fu);
        G.environment = Y, G.realm = Z?.utid || wB1(A.idTokenClaims) || "", G.localAccountId = Z?.uid || A.idTokenClaims?.oid || A.idTokenClaims?.sub || "";
        let J = A.idTokenClaims?.preferred_username || A.idTokenClaims?.upn,
            X = A.idTokenClaims?.emails ? A.idTokenClaims.emails[0] : null;
        if (G.username = J || X || "", G.loginHint = A.idTokenClaims?.login_hint, G.name = A.idTokenClaims?.name || "", G.cloudGraphHostName = A.cloudGraphHostName, G.msGraphHost = A.msGraphHost, A.tenantProfiles) G.tenantProfiles = A.tenantProfiles;
        else {
            let I = eMA(A.homeAccountId, G.localAccountId, G.realm, A.idTokenClaims);
            G.tenantProfiles = [I]
        }
        return G
    }
    static createFromAccountInfo(A, Q, B) {
        let G = new MK;
        return G.authorityType = A.authorityType || AQA.GENERIC_ACCOUNT_TYPE, G.homeAccountId = A.homeAccountId, G.localAccountId = A.localAccountId, G.nativeAccountId = A.nativeAccountId, G.realm = A.tenantId, G.environment = A.environment, G.username = A.username, G.name = A.name, G.loginHint = A.loginHint, G.cloudGraphHostName = Q, G.msGraphHost = B, G.tenantProfiles = Array.from(A.tenantProfiles?.values() || []), G.dataBoundary = A.dataBoundary, G
    }
    static generateHomeAccountId(A, Q, B, G, Z) {
        if (!(Q === XR.Adfs || Q === XR.Dsts)) {
            if (A) try {
                let Y = TXA(A, G.base64Decode);
                if (Y.uid && Y.utid) return `${Y.uid}.${Y.utid}`
            } catch (Y) {}
            B.warning("No client info in response")
        }
        return Z?.sub || ""
    }
    static isAccountEntity(A) {
        if (!A) return !1;
        return A.hasOwnProperty("homeAccountId") && A.hasOwnProperty("environment") && A.hasOwnProperty("realm") && A.hasOwnProperty("localAccountId") && A.hasOwnProperty("username") && A.hasOwnProperty("authorityType")
    }
    static accountInfoIsEqual(A, Q, B) {
        if (!A || !Q) return !1;
        let G = !0;
        if (B) {
            let Z = A.idTokenClaims || {},
                Y = Q.idTokenClaims || {};
            G = Z.iat === Y.iat && Z.nonce === Y.nonce
        }
        return A.homeAccountId === Q.homeAccountId && A.localAccountId === Q.localAccountId && A.username === Q.username && A.tenantId === Q.tenantId && A.loginHint === Q.loginHint && A.environment === Q.environment && A.nativeAccountId === Q.nativeAccountId && G
    }
}
