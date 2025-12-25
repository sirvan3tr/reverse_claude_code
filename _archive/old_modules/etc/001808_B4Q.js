var B4Q = U((Q4Q) => {
    Object.defineProperty(Q4Q, "__esModule", {
        value: !0
    });
    var c34 = o9Q(),
        l34 = mx(),
        s9Q = SO(),
        i34 = Fj(),
        n34 = GCA(),
        a34 = CN1(),
        o34 = {
            ip: !1,
            request: !0,
            transaction: !0,
            user: !0
        },
        r34 = ["cookies", "data", "headers", "method", "query_string", "url"],
        t9Q = ["id", "username", "email"];

    function s34(A, Q, B) {
        if (!A) return;
        if (!A.metadata.source || A.metadata.source === "url") {
            let [G, Z] = CdA(Q, {
                path: !0,
                method: !0
            });
            A.updateName(G), A.setMetadata({
                source: Z
            })
        }
        if (A.setAttribute("url", Q.originalUrl || Q.url), Q.baseUrl) A.setAttribute("baseUrl", Q.baseUrl);
        A.setData("query", e9Q(Q, B))
    }

    function CdA(A, Q = {}) {
        let B = A.method && A.method.toUpperCase(),
            G = "",
            Z = "url";
        if (Q.customRoute || A.route) G = Q.customRoute || `${A.baseUrl||""}${A.route&&A.route.path}`, Z = "route";
        else if (A.originalUrl || A.url) G = a34.stripUrlQueryAndFragment(A.originalUrl || A.url || "");
        let Y = "";
        if (Q.method && B) Y += B;
        if (Q.method && Q.path) Y += " ";
        if (Q.path && G) Y += G;
        return [Y, Z]
    }

    function t34(A, Q) {
        switch (Q) {
            case "path":
                return CdA(A, {
                    path: !0
                })[0];
            case "handler":
                return A.route && A.route.stack && A.route.stack[0] && A.route.stack[0].name || "<anonymous>";
            case "methodPath":
            default: {
                let B = A._reconstructedRoute ? A._reconstructedRoute : void 0;
                return CdA(A, {
                    path: !0,
                    method: !0,
                    customRoute: B
                })[0]
            }
        }
    }

    function e34(A, Q) {
        let B = {};
        return (Array.isArray(Q) ? Q : t9Q).forEach((Z) => {
            if (A && Z in A) B[Z] = A[Z]
        }), B
    }

    function $N1(A, Q) {
        let {
            include: B = r34,
            deps: G
        } = Q || {}, Z = {}, Y = A.headers || {}, J = A.method, X = Y.host || A.hostname || A.host || "<no host>", I = A.protocol === "https" || A.socket && A.socket.encrypted ? "https" : "http", W = A.originalUrl || A.url || "", K = W.startsWith(I) ? W : `${I}://${X}${W}`;
        return B.forEach((V) => {
            switch (V) {
                case "headers": {
                    if (Z.headers = Y, !B.includes("cookies")) delete Z.headers.cookie;
                    break
                }
                case "method": {
                    Z.method = J;
                    break
                }
                case "url": {
                    Z.url = K;
                    break
                }
                case "cookies": {
                    Z.cookies = A.cookies || Y.cookie && c34.parseCookie(Y.cookie) || {};
                    break
                }
                case "query_string": {
                    Z.query_string = e9Q(A, G);
                    break
                }
                case "data": {
                    if (J === "GET" || J === "HEAD") break;
                    if (A.body !== void 0) Z.data = s9Q.isString(A.body) ? A.body : JSON.stringify(n34.normalize(A.body));
                    break
                }
                default:
                    if ({}.hasOwnProperty.call(A, V)) Z[V] = A[V]
            }
        }), Z
    }

    function A54(A, Q, B) {
        let G = {
            ...o34,
            ...B && B.include
        };
        if (G.request) {
            let Z = Array.isArray(G.request) ? $N1(Q, {
                include: G.request,
                deps: B && B.deps
            }) : $N1(Q, {
                deps: B && B.deps
            });
            A.request = {
                ...A.request,
                ...Z
            }
        }
        if (G.user) {
            let Z = Q.user && s9Q.isPlainObject(Q.user) ? e34(Q.user, G.user) : {};
            if (Object.keys(Z).length) A.user = {
                ...A.user,
                ...Z
            }
        }
        if (G.ip) {
            let Z = Q.ip || Q.socket && Q.socket.remoteAddress;
            if (Z) A.user = {
                ...A.user,
                ip_address: Z
            }
        }
        if (G.transaction && !A.transaction) A.transaction = t34(Q, G.transaction);
        return A
    }

    function e9Q(A, Q) {
        let B = A.originalUrl || A.url || "";
        if (!B) return;
        if (B.startsWith("/")) B = `http://dogs.are.great${B}`;
        try {
            return A.query || typeof URL < "u" && new URL(B).search.slice(1) || Q && Q.url && Q.url.parse(B).query || void 0
        } catch (G) {
            return
        }
    }

    function A4Q(A) {
        let Q = {};
        try {
            A.forEach((B, G) => {
                if (typeof B === "string") Q[G] = B
            })
        } catch (B) {
            l34.DEBUG_BUILD && i34.logger.warn("Sentry failed extracting headers from a request object. If you see this, please file an issue.")
        }
        return Q
    }

    function Q54(A) {
        let Q = A4Q(A.headers);
        return {
            method: A.method,
            url: A.url,
            headers: Q
        }
    }
    Q4Q.DEFAULT_USER_INCLUDES = t9Q;
    Q4Q.addRequestDataToEvent = A54;
    Q4Q.addRequestDataToTransaction = s34;
    Q4Q.extractPathForTransaction = CdA;
    Q4Q.extractRequestData = $N1;
    Q4Q.winterCGHeadersToDict = A4Q;
    Q4Q.winterCGRequestToRequestData = Q54
});
