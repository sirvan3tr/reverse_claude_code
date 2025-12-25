class lN {
    constructor(A, Q, B) {
        this.httpMethod = A, this._baseEndpoint = Q, this.headers = {}, this.bodyParameters = {}, this.queryParameters = {}, this.retryPolicy = B || new l21
    }
    computeUri() {
        let A = new Map;
        if (this.queryParameters) J2.addExtraQueryParameters(A, this.queryParameters);
        let Q = CF.mapToQueryString(A);
        return B8.appendQueryString(this._baseEndpoint, Q)
    }
    computeParametersBodyString() {
        let A = new Map;
        if (this.bodyParameters) J2.addExtraQueryParameters(A, this.bodyParameters);
        return CF.mapToQueryString(A)
    }
}
