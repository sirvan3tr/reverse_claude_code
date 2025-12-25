var dXA = O(() => {
    qG();
    uQA();
    QJ(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    sw3 = {
        [G21]: "The file path in the WWW-Authenticate header does not contain a .key file.",
        [Z21]: "The file path in the WWW-Authenticate header is not in a valid Windows or Linux Format.",
        [tn]: "More than one ManagedIdentityIdType was provided.",
        [Y21]: "The secret in the file on the file path in the WWW-Authenticate header is greater than 4096 bytes.",
        [J21]: "The platform is not supported by Azure Arc. Azure Arc only supports Windows and Linux.",
        [PkB]: "A ManagedIdentityId id was not provided.",
        [gQA.AZURE_POD_IDENTITY_AUTHORITY_HOST]: `The Managed Identity's '${p4.AZURE_POD_IDENTITY_AUTHORITY_HOST}' environment variable is malformed.`,
        [gQA.IDENTITY_ENDPOINT]: `The Managed Identity's '${p4.IDENTITY_ENDPOINT}' environment variable is malformed.`,
        [gQA.IMDS_ENDPOINT]: `The Managed Identity's '${p4.IMDS_ENDPOINT}' environment variable is malformed.`,
        [gQA.MSI_ENDPOINT]: `The Managed Identity's '${p4.MSI_ENDPOINT}' environment variable is malformed.`,
        [SkB]: "Authentication unavailable. The request to the managed identity endpoint timed out.",
        [X21]: "Azure Arc Managed Identities can only be system assigned.",
        [I21]: "Cloud Shell Managed Identities can only be system assigned.",
        [W21]: "Unable to create a Managed Identity source based on environment variables.",
        [TRA]: "Unable to read the secret file.",
        [xkB]: "Service Fabric user assigned managed identity ClientId or ResourceId is not configurable at runtime.",
        [K21]: "A 401 response was received form the Azure Arc Managed Identity, but the www-authenticate header is missing.",
        [V21]: "A 401 response was received form the Azure Arc Managed Identity, but the www-authenticate header is in an unsupported format."
    };
    G10 = class G10 extends _6 {
        constructor(A) {
            super(A, sw3[A]);
            this.name = "ManagedIdentityError", Object.setPrototypeOf(this, G10.prototype)
        }
    }
});
