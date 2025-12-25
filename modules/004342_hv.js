class hv {
    constructor({
        additionalAllowedHeaderNames: A = [],
        additionalAllowedQueryParameters: Q = []
    } = {}) {
        A = B$3.concat(A), Q = G$3.concat(Q), this.allowedHeaderNames = new Set(A.map((B) => B.toLowerCase())), this.allowedQueryParameters = new Set(Q.map((B) => B.toLowerCase()))
    }
    sanitize(A) {
        let Q = new Set;
        return JSON.stringify(A, (B, G) => {
            if (G instanceof Error) return Object.assign(Object.assign({}, G), {
                name: G.name,
                message: G.message
            });
            if (B === "headers") return this.sanitizeHeaders(G);
            else if (B === "url") return this.sanitizeUrl(G);
            else if (B === "query") return this.sanitizeQuery(G);
            else if (B === "body") return;
            else if (B === "response") return;
            else if (B === "operationSpec") return;
            else if (Array.isArray(G) || JMA(G)) {
                if (Q.has(G)) return "[Circular]";
                Q.add(G)
            }
            return G
        }, 2)
    }
    sanitizeUrl(A) {
        if (typeof A !== "string" || A === null || A === "") return A;
        let Q = new URL(A);
        if (!Q.search) return A;
        for (let [B] of Q.searchParams)
            if (!this.allowedQueryParameters.has(B.toLowerCase())) Q.searchParams.set(B, kt1);
        return Q.toString()
    }
    sanitizeHeaders(A) {
        let Q = {};
        for (let B of Object.keys(A))
            if (this.allowedHeaderNames.has(B.toLowerCase())) Q[B] = A[B];
            else Q[B] = kt1;
        return Q
    }
    sanitizeQuery(A) {
        if (typeof A !== "object" || A === null) return A;
        let Q = {};
        for (let B of Object.keys(A))
            if (this.allowedQueryParameters.has(B.toLowerCase())) Q[B] = A[B];
            else Q[B] = kt1;
        return Q
    }
}
