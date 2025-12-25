function hQQ(A, Q, B) {
    let G = Q;
    if (!G && G !== !1) {
        let Z = bQQ.default.getProxyForUrl(B);
        if (Z) G = new URL(Z)
    }
    if (G) {
        if (G.username) G.auth = (G.username || "") + ":" + (G.password || "");
        if (G.auth) {
            if (G.auth.username || G.auth.password) G.auth = (G.auth.username || "") + ":" + (G.auth.password || "");
            let Y = Buffer.from(G.auth, "utf8").toString("base64");
            A.headers["Proxy-Authorization"] = "Basic " + Y
        }
        A.headers.host = A.hostname + (A.port ? ":" + A.port : "");
        let Z = G.hostname || G.host;
        if (A.hostname = Z, A.host = Z, A.port = G.port, A.path = B, G.protocol) A.protocol = G.protocol.includes(":") ? G.protocol : `${G.protocol}:`
    }
    A.beforeRedirects.proxy = function(Y) {
        hQQ(Y, Q, Y.href)
    }
}
