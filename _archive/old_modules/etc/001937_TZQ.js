var TZQ = U((jZQ) => {
    var {
        _optionalChain: ex
    } = CQ();
    Object.defineProperty(jZQ, "__esModule", {
        value: !0
    });
    var ZO1 = LA("url"),
        zL4 = he();

    function CL4(A) {
        let {
            protocol: Q,
            hostname: B,
            port: G
        } = _ZQ(A), Z = A.path ? A.path : "/";
        return `${Q}//${B}${G}${Z}`
    }

    function RZQ(A) {
        let {
            protocol: Q,
            hostname: B,
            port: G
        } = _ZQ(A), Z = A.pathname || "/", Y = A.auth ? $L4(A.auth) : "";
        return `${Q}//${Y}${B}${G}${Z}`
    }

    function $L4(A) {
        let [Q, B] = A.split(":");
        return `${Q?"[Filtered]":""}:${B?"[Filtered]":""}@`
    }

    function UL4(A, Q, B) {
        if (!A) return A;
        let [G, Z] = A.split(" ");
        if (Q.host && !Q.protocol) Q.protocol = ex([B, "optionalAccess", (Y) => Y.agent, "optionalAccess", (Y) => Y.protocol]), Z = RZQ(Q);
        if (ex([Z, "optionalAccess", (Y) => Y.startsWith, "call", (Y) => Y("///")])) Z = Z.slice(2);
        return `${G} ${Z}`
    }

    function YO1(A) {
        let Q = {
            protocol: A.protocol,
            hostname: typeof A.hostname === "string" && A.hostname.startsWith("[") ? A.hostname.slice(1, -1) : A.hostname,
            hash: A.hash,
            search: A.search,
            pathname: A.pathname,
            path: `${A.pathname||""}${A.search||""}`,
            href: A.href
        };
        if (A.port !== "") Q.port = Number(A.port);
        if (A.username || A.password) Q.auth = `${A.username}:${A.password}`;
        return Q
    }

    function wL4(A, Q) {
        let B, G;
        if (typeof Q[Q.length - 1] === "function") B = Q.pop();
        if (typeof Q[0] === "string") G = YO1(new ZO1.URL(Q[0]));
        else if (Q[0] instanceof ZO1.URL) G = YO1(Q[0]);
        else {
            G = Q[0];
            try {
                let Z = new ZO1.URL(G.path || "", `${G.protocol||"http:"}//${G.hostname}`);
                G = {
                    pathname: Z.pathname,
                    search: Z.search,
                    hash: Z.hash,
                    ...G
                }
            } catch (Z) {}
        }
        if (Q.length === 2) G = {
            ...G,
            ...Q[1]
        };
        if (G.protocol === void 0)
            if (zL4.NODE_VERSION.major > 8) G.protocol = ex([ex([A, "optionalAccess", (Z) => Z.globalAgent]), "optionalAccess", (Z) => Z.protocol]) || ex([G.agent, "optionalAccess", (Z) => Z.protocol]) || ex([G._defaultAgent, "optionalAccess", (Z) => Z.protocol]);
            else G.protocol = ex([G.agent, "optionalAccess", (Z) => Z.protocol]) || ex([G._defaultAgent, "optionalAccess", (Z) => Z.protocol]) || ex([ex([A, "optionalAccess", (Z) => Z.globalAgent]), "optionalAccess", (Z) => Z.protocol]);
        if (B) return [G, B];
        else return [G]
    }

    function _ZQ(A) {
        let Q = A.protocol || "",
            B = A.hostname || A.host || "",
            G = !A.port || A.port === 80 || A.port === 443 || /^(.*):(\d+)$/.test(B) ? "" : `:${A.port}`;
        return {
            protocol: Q,
            hostname: B,
            port: G
        }
    }
    jZQ.cleanSpanDescription = UL4;
    jZQ.extractRawUrl = CL4;
    jZQ.extractUrl = RZQ;
    jZQ.normalizeRequestArgs = wL4;
    jZQ.urlToOptions = YO1
});
