function mt1(A = {}) {
    var Q;
    let B = (Q = A.logger) !== null && Q !== void 0 ? Q : fT.info,
        G = new hv({
            additionalAllowedHeaderNames: A.additionalAllowedHeaderNames,
            additionalAllowedQueryParameters: A.additionalAllowedQueryParameters
        });
    return {
        name: ut1,
        async sendRequest(Z, Y) {
            if (!B.enabled) return Y(Z);
            B(`Request: ${G.sanitize(Z)}`);
            let J = await Y(Z);
            return B(`Response status code: ${J.status}`), B(`Headers: ${G.sanitize(J.headers)}`), J
        }
    }
}
