var wuB = O(() => {
    nQA();
    QJ();
    aQA(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    _j3 = `Only client id is supported for user-assigned managed identity in ${Y6.MACHINE_LEARNING}.`;
    eQA = class eQA extends Kw {
        constructor(A, Q, B, G, Z, Y, J) {
            super(A, Q, B, G, Z);
            this.msiEndpoint = Y, this.secret = J
        }
        static getEnvironmentVariables() {
            let A = process.env[p4.MSI_ENDPOINT],
                Q = process.env[p4.MSI_SECRET];
            return [A, Q]
        }
        static tryCreate(A, Q, B, G, Z) {
            let [Y, J] = eQA.getEnvironmentVariables();
            if (!Y || !J) return A.info(`[Managed Identity] ${Y6.MACHINE_LEARNING} managed identity is unavailable because one or both of the '${p4.MSI_ENDPOINT}' and '${p4.MSI_SECRET}' environment variables are not defined.`), null;
            let X = eQA.getValidatedEnvVariableUrlString(p4.MSI_ENDPOINT, Y, Y6.MACHINE_LEARNING, A);
            return A.info(`[Managed Identity] Environment variables validation passed for ${Y6.MACHINE_LEARNING} managed identity. Endpoint URI: ${X}. Creating ${Y6.MACHINE_LEARNING} managed identity.`), new eQA(A, Q, B, G, Z, Y, J)
        }
        createRequest(A, Q) {
            let B = new lN(AJ.GET, this.msiEndpoint);
            if (B.headers[Xw.METADATA_HEADER_NAME] = "true", B.headers[Xw.ML_AND_SF_SECRET_HEADER_NAME] = this.secret, B.queryParameters[RK.API_VERSION] = Rj3, B.queryParameters[RK.RESOURCE] = A, Q.idType === jX.SYSTEM_ASSIGNED) B.queryParameters[iQA.MANAGED_IDENTITY_CLIENT_ID_2017] = process.env[p4.DEFAULT_IDENTITY_CLIENT_ID];
            else if (Q.idType === jX.USER_ASSIGNED_CLIENT_ID) B.queryParameters[this.getManagedIdentityUserAssignedIdQueryParameterKey(Q.idType, !1, !0)] = Q.id;
            else throw Error(_j3);
            return B
        }
    }
});
