var CN1 = U((r9Q) => {
    Object.defineProperty(r9Q, "__esModule", {
        value: !0
    });

    function b34(A) {
        if (!A) return {};
        let Q = A.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
        if (!Q) return {};
        let B = Q[6] || "",
            G = Q[8] || "";
        return {
            host: Q[4],
            path: Q[5],
            protocol: Q[2],
            search: B,
            hash: G,
            relative: Q[5] + B + G
        }
    }

    function f34(A) {
        return A.split(/[\?#]/, 1)[0]
    }

    function h34(A) {
        return A.split(/\\?\//).filter((Q) => Q.length > 0 && Q !== ",").length
    }

    function g34(A) {
        let {
            protocol: Q,
            host: B,
            path: G
        } = A, Z = B && B.replace(/^.*@/, "[filtered]:[filtered]@").replace(/(:80)$/, "").replace(/(:443)$/, "") || "";
        return `${Q?`${Q}://`:""}${Z}${G}`
    }
    r9Q.getNumberOfUrlSegments = h34;
    r9Q.getSanitizedUrlString = g34;
    r9Q.parseUrl = b34;
    r9Q.stripUrlQueryAndFragment = f34
});
