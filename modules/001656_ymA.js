function ymA(A) {
    if (ow1(A), A.headers = HX.from(A.headers), A.data = jzA.call(A, A.transformRequest), ["post", "put", "patch"].indexOf(A.method) !== -1) A.headers.setContentType("application/x-www-form-urlencoded", !1);
    return xmA.getAdapter(A.adapter || n3A.adapter)(A).then(function(G) {
        return ow1(A), G.data = jzA.call(A, A.transformResponse, G), G.headers = HX.from(G.headers), G
    }, function(G) {
        if (!TzA(G)) {
            if (ow1(A), G && G.response) G.response.data = jzA.call(A, A.transformResponse, G.response), G.response.headers = HX.from(G.response.headers)
        }
        return Promise.reject(G)
    })
}
