var aAQ = U((L14) => {
    /*!
     * mime-types
     * Copyright(c) 2014 Jonathan Ong
     * Copyright(c) 2015 Douglas Christopher Wilson
     * MIT Licensed
     */
    var WmA = pAQ(),
        C14 = LA("path").extname,
        cAQ = /^\s*([^;\s]*)(?:;|\s|$)/,
        $14 = /^text\//i;
    L14.charset = lAQ;
    L14.charsets = {
        lookup: lAQ
    };
    L14.contentType = U14;
    L14.extension = w14;
    L14.extensions = Object.create(null);
    L14.lookup = q14;
    L14.types = Object.create(null);
    N14(L14.extensions, L14.types);

    function lAQ(A) {
        if (!A || typeof A !== "string") return !1;
        var Q = cAQ.exec(A),
            B = Q && WmA[Q[1].toLowerCase()];
        if (B && B.charset) return B.charset;
        if (Q && $14.test(Q[1])) return "UTF-8";
        return !1
    }

    function U14(A) {
        if (!A || typeof A !== "string") return !1;
        var Q = A.indexOf("/") === -1 ? L14.lookup(A) : A;
        if (!Q) return !1;
        if (Q.indexOf("charset") === -1) {
            var B = L14.charset(Q);
            if (B) Q += "; charset=" + B.toLowerCase()
        }
        return Q
    }

    function w14(A) {
        if (!A || typeof A !== "string") return !1;
        var Q = cAQ.exec(A),
            B = Q && L14.extensions[Q[1].toLowerCase()];
        if (!B || !B.length) return !1;
        return B[0]
    }

    function q14(A) {
        if (!A || typeof A !== "string") return !1;
        var Q = C14("x." + A).toLowerCase().substr(1);
        if (!Q) return !1;
        return L14.types[Q] || !1
    }

    function N14(A, Q) {
        var B = ["nginx", "apache", void 0, "iana"];
        Object.keys(WmA).forEach(function(Z) {
            var Y = WmA[Z],
                J = Y.extensions;
            if (!J || !J.length) return;
            A[Z] = J;
            for (var X = 0; X < J.length; X++) {
                var I = J[X];
                if (Q[I]) {
                    var W = B.indexOf(WmA[Q[I]].source),
                        K = B.indexOf(Y.source);
                    if (Q[I] !== "application/octet-stream" && (W > K || W === K && Q[I].substr(0, 12) === "application/")) continue
                }
                Q[I] = Z
            }
        })
    }
});
