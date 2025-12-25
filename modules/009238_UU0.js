var UU0 = U((oa2) => {
    Object.defineProperty(oa2, "__esModule", {
        value: !0
    });
    oa2.FetchHTTPClient = void 0;
    var BA7 = ia2(),
        GA7 = na2();
    class aa2 {
        constructor(A) {
            this._fetch = A ?? GA7.fetch
        }
        async makeRequest(A) {
            let [Q, B] = (0, BA7.abortSignalAfterTimeout)(A.httpRequestTimeout), G = {
                url: A.url,
                method: A.method,
                headers: A.headers,
                body: JSON.stringify(A.data),
                signal: Q
            };
            return this._fetch(A.url, G).finally(() => clearTimeout(B))
        }
    }
    oa2.FetchHTTPClient = aa2
});
