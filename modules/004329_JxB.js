class JxB {
    constructor(A) {
        var Q, B, G, Z, Y, J, X;
        this.url = A.url, this.body = A.body, this.headers = (Q = A.headers) !== null && Q !== void 0 ? Q : fv(), this.method = (B = A.method) !== null && B !== void 0 ? B : "GET", this.timeout = (G = A.timeout) !== null && G !== void 0 ? G : 0, this.multipartBody = A.multipartBody, this.formData = A.formData, this.disableKeepAlive = (Z = A.disableKeepAlive) !== null && Z !== void 0 ? Z : !1, this.proxySettings = A.proxySettings, this.streamResponseStatusCodes = A.streamResponseStatusCodes, this.withCredentials = (Y = A.withCredentials) !== null && Y !== void 0 ? Y : !1, this.abortSignal = A.abortSignal, this.onUploadProgress = A.onUploadProgress, this.onDownloadProgress = A.onDownloadProgress, this.requestId = A.requestId || YMA(), this.allowInsecureConnection = (J = A.allowInsecureConnection) !== null && J !== void 0 ? J : !1, this.enableBrowserStreams = (X = A.enableBrowserStreams) !== null && X !== void 0 ? X : !1, this.requestOverrides = A.requestOverrides, this.authSchemes = A.authSchemes
    }
}

