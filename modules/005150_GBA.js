class GBA {
    constructor(A) {
        this.azureFederatedTokenFileContent = void 0, this.cacheDate = void 0;
        let Q = uQ1(zT3).assigned.join(", ");
        Z_A.info(`Found the following environment variables: ${Q}`);
        let B = A !== null && A !== void 0 ? A : {},
            G = B.tenantId || process.env.AZURE_TENANT_ID,
            Z = B.clientId || process.env.AZURE_CLIENT_ID;
        if (this.federatedTokenFilePath = B.tokenFilePath || process.env.AZURE_FEDERATED_TOKEN_FILE, G) Qw(Z_A, G);
        if (!Z) throw new F4(`${BBA}: is unavailable. clientId is a required parameter. In DefaultAzureCredential and ManagedIdentityCredential, this can be provided as an environment variable - "AZURE_CLIENT_ID".
        See the troubleshooting guide for more information: https://aka.ms/azsdk/js/identity/workloadidentitycredential/troubleshoot`);
        if (!G) throw new F4(`${BBA}: is unavailable. tenantId is a required parameter. In DefaultAzureCredential and ManagedIdentityCredential, this can be provided as an environment variable - "AZURE_TENANT_ID".
        See the troubleshooting guide for more information: https://aka.ms/azsdk/js/identity/workloadidentitycredential/troubleshoot`);
        if (!this.federatedTokenFilePath) throw new F4(`${BBA}: is unavailable. federatedTokenFilePath is a required parameter. In DefaultAzureCredential and ManagedIdentityCredential, this can be provided as an environment variable - "AZURE_FEDERATED_TOKEN_FILE".
        See the troubleshooting guide for more information: https://aka.ms/azsdk/js/identity/workloadidentitycredential/troubleshoot`);
        Z_A.info(`Invoking ClientAssertionCredential with tenant ID: ${G}, clientId: ${B.clientId} and federated token path: [REDACTED]`), this.client = new L00(G, Z, this.readFileContents.bind(this), A)
    }
    async getToken(A, Q) {
        if (!this.client) {
            let B = `${BBA}: is unavailable. tenantId, clientId, and federatedTokenFilePath are required parameters. 
      In DefaultAzureCredential and ManagedIdentityCredential, these can be provided as environment variables - 
      "AZURE_TENANT_ID",
      "AZURE_CLIENT_ID",
      "AZURE_FEDERATED_TOKEN_FILE". See the troubleshooting guide for more information: https://aka.ms/azsdk/js/identity/workloadidentitycredential/troubleshoot`;
            throw Z_A.info(B), new F4(B)
        }
        return Z_A.info("Invoking getToken() of Client Assertion Credential"), this.client.getToken(A, Q)
    }
    async readFileContents() {
        if (this.cacheDate !== void 0 && Date.now() - this.cacheDate >= 300000) this.azureFederatedTokenFileContent = void 0;
        if (!this.federatedTokenFilePath) throw new F4(`${BBA}: is unavailable. Invalid file path provided ${this.federatedTokenFilePath}.`);
        if (!this.azureFederatedTokenFileContent) {
            let Q = (await ET3(this.federatedTokenFilePath, "utf8")).trim();
            if (!Q) throw new F4(`${BBA}: is unavailable. No content on the file ${this.federatedTokenFilePath}.`);
            else this.azureFederatedTokenFileContent = Q, this.cacheDate = Date.now()
        }
        return this.azureFederatedTokenFileContent
    }
}
