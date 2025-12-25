var FuB = O(() => {
    aQA();
    nQA();
    QJ();
    dXA();
    uQA(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    rQA = class rQA extends Kw {
        constructor(A, Q, B, G, Z, Y) {
            super(A, Q, B, G, Z);
            this.msiEndpoint = Y
        }
        static getEnvironmentVariables() {
            return [process.env[p4.MSI_ENDPOINT]]
        }
        static tryCreate(A, Q, B, G, Z, Y) {
            let [J] = rQA.getEnvironmentVariables();
            if (!J) return A.info(`[Managed Identity] ${Y6.CLOUD_SHELL} managed identity is unavailable because the '${p4.MSI_ENDPOINT} environment variable is not defined.`), null;
            let X = rQA.getValidatedEnvVariableUrlString(p4.MSI_ENDPOINT, J, Y6.CLOUD_SHELL, A);
            if (A.info(`[Managed Identity] Environment variable validation passed for ${Y6.CLOUD_SHELL} managed identity. Endpoint URI: ${X}. Creating ${Y6.CLOUD_SHELL} managed identity.`), Y.idType !== jX.SYSTEM_ASSIGNED) throw FW(I21);
            return new rQA(A, Q, B, G, Z, J)
        }
        createRequest(A) {
            let Q = new lN(AJ.POST, this.msiEndpoint);
            return Q.headers[Xw.METADATA_HEADER_NAME] = "true", Q.bodyParameters[RK.RESOURCE] = A, Q
        }
    }
});
