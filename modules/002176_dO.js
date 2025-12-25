var dO = U((Ki4) => {
    var Wi4 = MEQ(),
        REQ = (A) => {
            if (typeof A === "string") return REQ(new URL(A));
            let {
                hostname: Q,
                pathname: B,
                port: G,
                protocol: Z,
                search: Y
            } = A, J;
            if (Y) J = Wi4.parseQueryString(Y);
            return {
                hostname: Q,
                port: G ? parseInt(G) : void 0,
                protocol: Z,
                path: B,
                query: J
            }
        };
    Ki4.parseUrl = REQ
});
