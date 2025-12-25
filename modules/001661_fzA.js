class fzA {
    constructor(A) {
        this.defaults = A, this.interceptors = {
            request: new Cw1,
            response: new Cw1
        }
    }
    async request(A, Q) {
        try {
            return await this._request(A, Q)
        } catch (B) {
            if (B instanceof Error) {
                let G = {};
                Error.captureStackTrace ? Error.captureStackTrace(G) : G = Error();
                let Z = G.stack ? G.stack.replace(/^.+\n/, "") : "";
                try {
                    if (!B.stack) B.stack = Z;
                    else if (Z && !String(B.stack).endsWith(Z.replace(/^.+\n.+\n/, ""))) B.stack += `
` + Z
                } catch (Y) {}
            }
            throw B
        }
    }
    _request(A, Q) {
        if (typeof A === "string") Q = Q || {}, Q.url = A;
        else Q = A || {};
        Q = Dj(this.defaults, Q);
        let {
            transitional: B,
            paramsSerializer: G,
            headers: Z
        } = Q;
        if (B !== void 0) bzA.assertOptions(B, {
            silentJSONParsing: fx.transitional(fx.boolean),
            forcedJSONParsing: fx.transitional(fx.boolean),
            clarifyTimeoutError: fx.transitional(fx.boolean)
        }, !1);
        if (G != null)
            if (o1.isFunction(G)) Q.paramsSerializer = {
                serialize: G
            };
            else bzA.assertOptions(G, {
                encode: fx.function,
                serialize: fx.function
            }, !0);
        if (Q.allowAbsoluteUrls !== void 0);
        else if (this.defaults.allowAbsoluteUrls !== void 0) Q.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
        else Q.allowAbsoluteUrls = !0;
        bzA.assertOptions(Q, {
            baseUrl: fx.spelling("baseURL"),
            withXsrfToken: fx.spelling("withXSRFToken")
        }, !0), Q.method = (Q.method || this.defaults.method || "get").toLowerCase();
        let Y = Z && o1.merge(Z.common, Z[Q.method]);
        Z && o1.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (D) => {
            delete Z[D]
        }), Q.headers = HX.concat(Y, Z);
        let J = [],
            X = !0;
        this.interceptors.request.forEach(function(F) {
            if (typeof F.runWhen === "function" && F.runWhen(Q) === !1) return;
            X = X && F.synchronous, J.unshift(F.fulfilled, F.rejected)
        });
        let I = [];
        this.interceptors.response.forEach(function(F) {
            I.push(F.fulfilled, F.rejected)
        });
        let W, K = 0,
            V;
        if (!X) {
            let D = [ymA.bind(this), void 0];
            D.unshift.apply(D, J), D.push.apply(D, I), V = D.length, W = Promise.resolve(Q);
            while (K < V) W = W.then(D[K++], D[K++]);
            return W
        }
        V = J.length;
        let H = Q;
        K = 0;
        while (K < V) {
            let D = J[K++],
                F = J[K++];
            try {
                H = D(H)
            } catch (E) {
                F.call(this, E);
                break
            }
        }
        try {
            W = ymA.call(this, H)
        } catch (D) {
            return Promise.reject(D)
        }
        K = 0, V = I.length;
        while (K < V) W = W.then(I[K++], I[K++]);
        return W
    }
    getUri(A) {
        A = Dj(this.defaults, A);
        let Q = De(A.baseURL, A.url, A.allowAbsoluteUrls);
        return Ve(Q, A.params, A.paramsSerializer)
    }
}
