class ju {
    constructor(A, Q, B, G, Z) {
        this.logger = A, this.nodeStorage = Q, this.networkClient = B, this.cryptoProvider = G, this.disableInternalRetries = Z
    }
    async sendManagedIdentityTokenRequest(A, Q, B, G) {
        if (!ju.identitySource) ju.identitySource = this.selectManagedIdentitySource(this.logger, this.nodeStorage, this.networkClient, this.cryptoProvider, this.disableInternalRetries, Q);
        return ju.identitySource.acquireTokenWithManagedIdentity(A, Q, B, G)
    }
    allEnvironmentVariablesAreDefined(A) {
        return Object.values(A).every((Q) => {
            return Q !== void 0
        })
    }
    getManagedIdentitySource() {
        return ju.sourceName = this.allEnvironmentVariablesAreDefined(tQA.getEnvironmentVariables()) ? Y6.SERVICE_FABRIC : this.allEnvironmentVariablesAreDefined(oQA.getEnvironmentVariables()) ? Y6.APP_SERVICE : this.allEnvironmentVariablesAreDefined(eQA.getEnvironmentVariables()) ? Y6.MACHINE_LEARNING : this.allEnvironmentVariablesAreDefined(rQA.getEnvironmentVariables()) ? Y6.CLOUD_SHELL : this.allEnvironmentVariablesAreDefined(Aa.getEnvironmentVariables()) ? Y6.AZURE_ARC : Y6.DEFAULT_TO_IMDS, ju.sourceName
    }
    selectManagedIdentitySource(A, Q, B, G, Z, Y) {
        let J = tQA.tryCreate(A, Q, B, G, Z, Y) || oQA.tryCreate(A, Q, B, G, Z) || eQA.tryCreate(A, Q, B, G, Z) || rQA.tryCreate(A, Q, B, G, Z, Y) || Aa.tryCreate(A, Q, B, G, Z, Y) || A_A.tryCreate(A, Q, B, G, Z);
        if (!J) throw FW(W21);
        return J
    }
}
