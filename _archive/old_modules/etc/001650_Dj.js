function Dj(A, Q) {
    Q = Q || {};
    let B = {};

    function G(W, K, V, H) {
        if (o1.isPlainObject(W) && o1.isPlainObject(K)) return o1.merge.call({
            caseless: H
        }, W, K);
        else if (o1.isPlainObject(K)) return o1.merge({}, K);
        else if (o1.isArray(K)) return K.slice();
        return K
    }

    function Z(W, K, V, H) {
        if (!o1.isUndefined(K)) return G(W, K, V, H);
        else if (!o1.isUndefined(W)) return G(void 0, W, V, H)
    }

    function Y(W, K) {
        if (!o1.isUndefined(K)) return G(void 0, K)
    }

    function J(W, K) {
        if (!o1.isUndefined(K)) return G(void 0, K);
        else if (!o1.isUndefined(W)) return G(void 0, W)
    }

    function X(W, K, V) {
        if (V in Q) return G(W, K);
        else if (V in A) return G(void 0, W)
    }
    let I = {
        url: Y,
        method: Y,
        data: Y,
        baseURL: J,
        transformRequest: J,
        transformResponse: J,
        paramsSerializer: J,
        timeout: J,
        timeoutMessage: J,
        withCredentials: J,
        withXSRFToken: J,
        adapter: J,
        responseType: J,
        xsrfCookieName: J,
        xsrfHeaderName: J,
        onUploadProgress: J,
        onDownloadProgress: J,
        decompress: J,
        maxContentLength: J,
        maxBodyLength: J,
        beforeRedirect: J,
        transport: J,
        httpAgent: J,
        httpsAgent: J,
        cancelToken: J,
        socketPath: J,
        responseEncoding: J,
        validateStatus: X,
        headers: (W, K, V) => Z(lQQ(W), lQQ(K), V, !0)
    };
    return o1.forEach(Object.keys(Object.assign({}, A, Q)), function(K) {
        let V = I[K] || Z,
            H = V(A[K], Q[K], K);
        o1.isUndefined(H) && V !== X || (B[K] = H)
    }), B
}
