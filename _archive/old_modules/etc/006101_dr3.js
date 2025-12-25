function dr3(A) {
    let Q = typeof A === "string" ? new URL(A) : A,
        B = Q.pathname !== "/",
        G = [];
    if (!B) return G.push({
        url: new URL("/.well-known/oauth-authorization-server", Q.origin),
        type: "oauth"
    }), G.push({
        url: new URL("/.well-known/openid-configuration", Q.origin),
        type: "oidc"
    }), G;
    let Z = Q.pathname;
    if (Z.endsWith("/")) Z = Z.slice(0, -1);
    return G.push({
        url: new URL(`/.well-known/oauth-authorization-server${Z}`, Q.origin),
        type: "oauth"
    }), G.push({
        url: new URL(`/.well-known/openid-configuration${Z}`, Q.origin),
        type: "oidc"
    }), G.push({
        url: new URL(`${Z}/.well-known/openid-configuration`, Q.origin),
        type: "oidc"
    }), G
}
