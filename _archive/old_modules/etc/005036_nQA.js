var nQA = O(() => {
    qG();
    QJ();
    dXA();
    ZuB();
    YuB();
    uQA(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    iQA = {
        MANAGED_IDENTITY_CLIENT_ID_2017: "clientid",
        MANAGED_IDENTITY_CLIENT_ID: "client_id",
        MANAGED_IDENTITY_OBJECT_ID: "object_id",
        MANAGED_IDENTITY_RESOURCE_ID_IMDS: "msi_res_id",
        MANAGED_IDENTITY_RESOURCE_ID_NON_IMDS: "mi_res_id"
    };
    Kw.getValidatedEnvVariableUrlString = (A, Q, B, G) => {
        try {
            return new B8(Q).urlString
        } catch (Z) {
            throw G.info(`[Managed Identity] ${B} managed identity is unavailable because the '${A}' environment variable is malformed.`), FW(gQA[A])
        }
    }
});
