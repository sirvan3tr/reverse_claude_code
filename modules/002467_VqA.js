function VqA(A) {
    return (Q, B, G) => {
        if (typeof B === "function") G = B, B = null;
        if (!Q || typeof Q !== "string" && typeof Q !== "object" && !(Q instanceof URL)) throw new ZrA("invalid url");
        if (B != null && typeof B !== "object") throw new ZrA("invalid opts");
        if (B && B.path != null) {
            if (typeof B.path !== "string") throw new ZrA("invalid opts.path");
            let J = B.path;
            if (!B.path.startsWith("/")) J = `/${J}`;
            Q = new URL(YrA.parseOrigin(Q).origin + J)
        } else {
            if (!B) B = typeof Q === "object" ? Q : {};
            Q = YrA.parseURL(Q)
        }
        let {
            agent: Z,
            dispatcher: Y = rH8()
        } = B;
        if (Z) throw new ZrA("unsupported opts.agent. Did you mean opts.client?");
        return A.call(Y, {
            ...B,
            origin: Q.origin,
            path: Q.search ? `${Q.pathname}${Q.search}` : Q.pathname,
            method: B.method || (B.body ? "PUT" : "GET")
        }, G)
    }
}
