var IuB = O(() => {
    nQA();
    QJ();
    aQA(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    oQA = class oQA extends Kw {
        constructor(A, Q, B, G, Z, Y, J) {
            super(A, Q, B, G, Z);
            this.identityEndpoint = Y, this.identityHeader = J
        }
        static getEnvironmentVariables() {
            let A = process.env[p4.IDENTITY_ENDPOINT],
                Q = process.env[p4.IDENTITY_HEADER];
            return [A, Q]
        }
        static tryCreate(A, Q, B, G, Z) {
            let [Y, J] = oQA.getEnvironmentVariables();
            if (!Y || !J) return A.info(`[Managed Identity] ${Y6.APP_SERVICE} managed identity is unavailable because one or both of the '${p4.IDENTITY_HEADER}' and '${p4.IDENTITY_ENDPOINT}' environment variables are not defined.`), null;
            let X = oQA.getValidatedEnvVariableUrlString(p4.IDENTITY_ENDPOINT, Y, Y6.APP_SERVICE, A);
            return A.info(`[Managed Identity] Environment variables validation passed for ${Y6.APP_SERVICE} managed identity. Endpoint URI: ${X}. Creating ${Y6.APP_SERVICE} managed identity.`), new oQA(A, Q, B, G, Z, Y, J)
        }
        createRequest(A, Q) {
            let B = new lN(AJ.GET, this.identityEndpoint);
            if (B.headers[Xw.APP_SERVICE_SECRET_HEADER_NAME] = this.identityHeader, B.queryParameters[RK.API_VERSION] = Wj3, B.queryParameters[RK.RESOURCE] = A, Q.idType !== jX.SYSTEM_ASSIGNED) B.queryParameters[this.getManagedIdentityUserAssignedIdQueryParameterKey(Q.idType)] = Q.id;
            return B
        }
    }
});
