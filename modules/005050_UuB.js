var UuB = O(() => {
    aQA();
    nQA();
    QJ(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    tQA = class tQA extends Kw {
        constructor(A, Q, B, G, Z, Y, J) {
            super(A, Q, B, G, Z);
            this.identityEndpoint = Y, this.identityHeader = J
        }
        static getEnvironmentVariables() {
            let A = process.env[p4.IDENTITY_ENDPOINT],
                Q = process.env[p4.IDENTITY_HEADER],
                B = process.env[p4.IDENTITY_SERVER_THUMBPRINT];
            return [A, Q, B]
        }
        static tryCreate(A, Q, B, G, Z, Y) {
            let [J, X, I] = tQA.getEnvironmentVariables();
            if (!J || !X || !I) return A.info(`[Managed Identity] ${Y6.SERVICE_FABRIC} managed identity is unavailable because one or all of the '${p4.IDENTITY_HEADER}', '${p4.IDENTITY_ENDPOINT}' or '${p4.IDENTITY_SERVER_THUMBPRINT}' environment variables are not defined.`), null;
            let W = tQA.getValidatedEnvVariableUrlString(p4.IDENTITY_ENDPOINT, J, Y6.SERVICE_FABRIC, A);
            if (A.info(`[Managed Identity] Environment variables validation passed for ${Y6.SERVICE_FABRIC} managed identity. Endpoint URI: ${W}. Creating ${Y6.SERVICE_FABRIC} managed identity.`), Y.idType !== jX.SYSTEM_ASSIGNED) A.warning(`[Managed Identity] ${Y6.SERVICE_FABRIC} user assigned managed identity is configured in the cluster, not during runtime. See also: https://learn.microsoft.com/en-us/azure/service-fabric/configure-existing-cluster-enable-managed-identity-token-service.`);
            return new tQA(A, Q, B, G, Z, J, X)
        }
        createRequest(A, Q) {
            let B = new lN(AJ.GET, this.identityEndpoint);
            if (B.headers[Xw.ML_AND_SF_SECRET_HEADER_NAME] = this.identityHeader, B.queryParameters[RK.API_VERSION] = Mj3, B.queryParameters[RK.RESOURCE] = A, Q.idType !== jX.SYSTEM_ASSIGNED) B.queryParameters[this.getManagedIdentityUserAssignedIdQueryParameterKey(Q.idType)] = Q.id;
            return B
        }
    }
});
