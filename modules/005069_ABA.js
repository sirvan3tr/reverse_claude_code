function ABA(A, Q, B) {
    if (Q.name === "AuthError" || Q.name === "ClientAuthError" || Q.name === "BrowserAuthError") {
        let G = Q;
        switch (G.errorCode) {
            case "endpoints_resolution_error":
                return Q_A.info(UG(A, Q.message)), new F4(Q.message);
            case "device_code_polling_cancelled":
                return new zXA("The authentication has been aborted by the caller.");
            case "consent_required":
            case "interaction_required":
            case "login_required":
                Q_A.info(UG(A, `Authentication returned errorCode ${G.errorCode}`));
                break;
            default:
                Q_A.info(UG(A, `Failed to acquire token: ${Q.message}`));
                break
        }
    }
    if (Q.name === "ClientConfigurationError" || Q.name === "BrowserConfigurationAuthError" || Q.name === "AbortError" || Q.name === "AuthenticationError") return Q;
    if (Q.name === "NativeAuthError") return Q_A.info(UG(A, `Error from the native broker: ${Q.message} with status code: ${Q.statusCode}`)), Q;
    return new Ju({
        scopes: A,
        getTokenOptions: B,
        message: Q.message
    })
}

