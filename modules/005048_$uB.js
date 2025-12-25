var $uB = O(() => {
    aQA();
    nQA();
    QJ();
    zuB(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    Lj3 = `http://169.254.169.254${CuB}`;
    A_A = class A_A extends Kw {
        constructor(A, Q, B, G, Z, Y) {
            super(A, Q, B, G, Z);
            this.identityEndpoint = Y
        }
        static tryCreate(A, Q, B, G, Z) {
            let Y;
            if (process.env[p4.AZURE_POD_IDENTITY_AUTHORITY_HOST]) A.info(`[Managed Identity] Environment variable ${p4.AZURE_POD_IDENTITY_AUTHORITY_HOST} for ${Y6.IMDS} returned endpoint: ${process.env[p4.AZURE_POD_IDENTITY_AUTHORITY_HOST]}`), Y = A_A.getValidatedEnvVariableUrlString(p4.AZURE_POD_IDENTITY_AUTHORITY_HOST, `${process.env[p4.AZURE_POD_IDENTITY_AUTHORITY_HOST]}${CuB}`, Y6.IMDS, A);
            else A.info(`[Managed Identity] Unable to find ${p4.AZURE_POD_IDENTITY_AUTHORITY_HOST} environment variable for ${Y6.IMDS}, using the default endpoint.`), Y = Lj3;
            return new A_A(A, Q, B, G, Z, Y)
        }
        createRequest(A, Q) {
            let B = new lN(AJ.GET, this.identityEndpoint);
            if (B.headers[Xw.METADATA_HEADER_NAME] = "true", B.queryParameters[RK.API_VERSION] = Oj3, B.queryParameters[RK.RESOURCE] = A, Q.idType !== jX.SYSTEM_ASSIGNED) B.queryParameters[this.getManagedIdentityUserAssignedIdQueryParameterKey(Q.idType, !0)] = Q.id;
            return B.retryPolicy = new sQA, B
        }
    }
});
