var prQ = U((mrQ) => {
    Object.defineProperty(mrQ, "__esModule", {
        value: !0
    });
    mrQ.fromInstanceMetadata = void 0;
    var X_8 = OU(),
        I_8 = HAA(),
        W_8 = (A) => {
            return A?.logger?.debug("@smithy/credential-provider-imds", "fromInstanceMetadata"), async () => (0, I_8.fromInstanceMetadata)(A)().then((Q) => (0, X_8.setCredentialFeature)(Q, "CREDENTIALS_IMDS", "0"))
        };
    mrQ.fromInstanceMetadata = W_8
});
