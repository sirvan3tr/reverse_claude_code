var VkB = O(() => {
    qRA();
    nn();
    OK();
    MRA();
    RY();
    pn();
    SXA();
    mT();
    Lu();
    hB1();
    DW(); /*! @azure/msal-common v15.13.1 2025-10-29 */
    tB1 = class tB1 extends Gz {
        constructor(A, Q) {
            super(A, Q)
        }
        async acquireCachedToken(A) {
            this.performanceClient?.addQueueMeasurement(O0.SilentFlowClientAcquireCachedToken, A.correlationId);
            let Q = cZ.NOT_APPLICABLE;
            if (A.forceRefresh || !this.config.cacheOptions.claimsBasedCachingEnabled && !lZ.isEmptyObj(A.claims)) throw this.setCacheOutcome(cZ.FORCE_REFRESH_OR_CLAIMS, A.correlationId), YQ(Eu);
            if (!A.account) throw YQ(Du);
            let B = A.account.tenantId || GkB(A.authority),
                G = this.cacheManager.getTokenKeys(),
                Z = this.cacheManager.getAccessToken(A.account, A, G, B);
            if (!Z) throw this.setCacheOutcome(cZ.NO_CACHED_ACCESS_TOKEN, A.correlationId), YQ(Eu);
            else if (mA0(Z.cachedAt) || fXA(Z.expiresOn, this.config.systemOptions.tokenRenewalOffsetSeconds)) throw this.setCacheOutcome(cZ.CACHED_ACCESS_TOKEN_EXPIRED, A.correlationId), YQ(Eu);
            else if (Z.refreshOn && fXA(Z.refreshOn, 0)) Q = cZ.PROACTIVELY_REFRESHED;
            let Y = A.authority || this.authority.getPreferredCache(),
                J = {
                    account: this.cacheManager.getAccount(this.cacheManager.generateAccountKey(A.account), A.correlationId),
                    accessToken: Z,
                    idToken: this.cacheManager.getIdToken(A.account, A.correlationId, G, B, this.performanceClient),
                    refreshToken: null,
                    appMetadata: this.cacheManager.readAppMetadataFromCache(Y)
                };
            if (this.setCacheOutcome(Q, A.correlationId), this.config.serverTelemetryManager) this.config.serverTelemetryManager.incrementCacheHits();
            return [await D5(this.generateResultFromCacheRecord.bind(this), O0.SilentFlowClientGenerateResultFromCacheRecord, this.logger, this.performanceClient, A.correlationId)(J, A), Q]
        }
        setCacheOutcome(A, Q) {
            if (this.serverTelemetryManager?.setCacheOutcome(A), this.performanceClient?.addFields({
                    cacheOutcome: A
                }, Q), A !== cZ.NOT_APPLICABLE) this.logger.info(`Token refresh is required due to cache outcome: ${A}`)
        }
        async generateResultFromCacheRecord(A, Q) {
            this.performanceClient?.addQueueMeasurement(O0.SilentFlowClientGenerateResultFromCacheRecord, Q.correlationId);
            let B;
            if (A.idToken) B = Uu(A.idToken.secret, this.config.cryptoInterface.base64Decode);
            if (Q.maxAge || Q.maxAge === 0) {
                let G = B?.auth_time;
                if (!G) throw YQ(Hu);
                QRA(G, Q.maxAge)
            }
            return CI.generateAuthenticationResult(this.cryptoUtils, this.authority, A, !0, Q, B)
        }
    }
});
