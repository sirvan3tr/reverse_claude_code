var XQQ = U((MQ4) => {
    var wQ4 = LA("url").parse,
        qQ4 = {
            ftp: 21,
            gopher: 70,
            http: 80,
            https: 443,
            ws: 80,
            wss: 443
        },
        NQ4 = String.prototype.endsWith || function(A) {
            return A.length <= this.length && this.indexOf(A, this.length - A.length) !== -1
        };

    function LQ4(A) {
        var Q = typeof A === "string" ? wQ4(A) : A || {},
            B = Q.protocol,
            G = Q.host,
            Z = Q.port;
        if (typeof G !== "string" || !G || typeof B !== "string") return "";
        if (B = B.split(":", 1)[0], G = G.replace(/:\d*$/, ""), Z = parseInt(Z) || qQ4[B] || 0, !OQ4(G, Z)) return "";
        var Y = a3A("npm_config_" + B + "_proxy") || a3A(B + "_proxy") || a3A("npm_config_proxy") || a3A("all_proxy");
        if (Y && Y.indexOf("://") === -1) Y = B + "://" + Y;
        return Y
    }

    function OQ4(A, Q) {
        var B = (a3A("npm_config_no_proxy") || a3A("no_proxy")).toLowerCase();
        if (!B) return !0;
        if (B === "*") return !1;
        return B.split(/[,\s]/).every(function(G) {
            if (!G) return !0;
            var Z = G.match(/^(.+):(\d+)$/),
                Y = Z ? Z[1] : G,
                J = Z ? parseInt(Z[2]) : 0;
            if (J && J !== Q) return !0;
            if (!/^[.*]/.test(Y)) return A !== Y;
            if (Y.charAt(0) === "*") Y = Y.slice(1);
            return !NQ4.call(A, Y)
        })
    }

    function a3A(A) {
        return process.env[A.toLowerCase()] || process.env[A.toUpperCase()] || ""
    }
    MQ4.getProxyForUrl = LQ4
});
