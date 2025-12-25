var T4Q = U((j4Q) => {
    Object.defineProperty(j4Q, "__esModule", {
        value: !0
    });
    var M4Q = 60000;

    function R4Q(A, Q = Date.now()) {
        let B = parseInt(`${A}`, 10);
        if (!isNaN(B)) return B * 1000;
        let G = Date.parse(`${A}`);
        if (!isNaN(G)) return G - Q;
        return M4Q
    }

    function _4Q(A, Q) {
        return A[Q] || A.all || 0
    }

    function F74(A, Q, B = Date.now()) {
        return _4Q(A, Q) > B
    }

    function E74(A, {
        statusCode: Q,
        headers: B
    }, G = Date.now()) {
        let Z = {
                ...A
            },
            Y = B && B["x-sentry-rate-limits"],
            J = B && B["retry-after"];
        if (Y)
            for (let X of Y.trim().split(",")) {
                let [I, W, , , K] = X.split(":", 5), V = parseInt(I, 10), H = (!isNaN(V) ? V : 60) * 1000;
                if (!W) Z.all = G + H;
                else
                    for (let D of W.split(";"))
                        if (D === "metric_bucket") {
                            if (!K || K.split(";").includes("custom")) Z[D] = G + H
                        } else Z[D] = G + H
            } else if (J) Z.all = G + R4Q(J, G);
            else if (Q === 429) Z.all = G + 60000;
        return Z
    }
    j4Q.DEFAULT_RETRY_AFTER = M4Q;
    j4Q.disabledUntil = _4Q;
    j4Q.isRateLimited = F74;
    j4Q.parseRetryAfterHeader = R4Q;
    j4Q.updateRateLimits = E74
});
