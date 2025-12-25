function eyB(A, Q) {
    let B = null,
        G = null,
        Z, Y = Object.assign(Object.assign({}, EU3), Q),
        J = {
            get isRefreshing() {
                return B !== null
            },
            get shouldRefresh() {
                var I;
                if (J.isRefreshing) return !1;
                if ((G === null || G === void 0 ? void 0 : G.refreshAfterTimestamp) && G.refreshAfterTimestamp < Date.now()) return !0;
                return ((I = G === null || G === void 0 ? void 0 : G.expiresOnTimestamp) !== null && I !== void 0 ? I : 0) - Y.refreshWindowInMs < Date.now()
            },
            get mustRefresh() {
                return G === null || G.expiresOnTimestamp - Y.forcedRefreshWindowInMs < Date.now()
            }
        };

    function X(I, W) {
        var K;
        if (!J.isRefreshing) B = zU3(() => A.getToken(I, W), Y.retryIntervalInMs, (K = G === null || G === void 0 ? void 0 : G.expiresOnTimestamp) !== null && K !== void 0 ? K : Date.now()).then((H) => {
            return B = null, G = H, Z = W.tenantId, G
        }).catch((H) => {
            throw B = null, G = null, Z = void 0, H
        });
        return B
    }
    return async (I, W) => {
        let K = Boolean(W.claims),
            V = Z !== W.tenantId;
        if (K) G = null;
        if (V || K || J.mustRefresh) return X(I, W);
        if (J.shouldRefresh) X(I, W);
        return G
    }
}
