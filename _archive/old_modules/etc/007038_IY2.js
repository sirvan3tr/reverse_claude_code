function IY2(A) {
    let Q = BSA(A);
    if (Q) {
        let {
            code: G,
            isSSLError: Z
        } = Q;
        if (G === "ETIMEDOUT") return "Request timed out. Check your internet connection and proxy settings";
        if (Z) switch (G) {
            case "UNABLE_TO_VERIFY_LEAF_SIGNATURE":
            case "UNABLE_TO_GET_ISSUER_CERT":
            case "UNABLE_TO_GET_ISSUER_CERT_LOCALLY":
                return "Unable to connect to API: SSL certificate verification failed. Check your proxy or corporate SSL certificates";
            case "CERT_HAS_EXPIRED":
                return "Unable to connect to API: SSL certificate has expired";
            case "CERT_REVOKED":
                return "Unable to connect to API: SSL certificate has been revoked";
            case "DEPTH_ZERO_SELF_SIGNED_CERT":
            case "SELF_SIGNED_CERT_IN_CHAIN":
                return "Unable to connect to API: Self-signed certificate detected. Check your proxy or corporate SSL certificates";
            case "ERR_TLS_CERT_ALTNAME_INVALID":
            case "HOSTNAME_MISMATCH":
                return "Unable to connect to API: SSL certificate hostname mismatch";
            case "CERT_NOT_YET_VALID":
                return "Unable to connect to API: SSL certificate is not yet valid";
            default:
                return `Unable to connect to API: SSL error (${G})`
        }
    }
    if (A.message === "Connection error.") {
        if (Q?.code) return `Unable to connect to API (${Q.code})`;
        return "Unable to connect to API. Check your internet connection"
    }
    let B = wX5(A);
    return B !== A.message && B.length > 0 ? B : A.message
}
