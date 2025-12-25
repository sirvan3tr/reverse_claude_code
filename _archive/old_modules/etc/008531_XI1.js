var XI1 = U((AlZ, uf2) => {
    uf2.exports = lF;

    function lF(A) {
        if (!A) return Object.create(lF.prototype);
        this.url = A.replace(/^[ \t\n\r\f]+|[ \t\n\r\f]+$/g, "");
        var Q = lF.pattern.exec(this.url);
        if (Q) {
            if (Q[2]) this.scheme = Q[2];
            if (Q[4]) {
                var B = Q[4].match(lF.userinfoPattern);
                if (B) this.username = B[1], this.password = B[3], Q[4] = Q[4].substring(B[0].length);
                if (Q[4].match(lF.portPattern)) {
                    var G = Q[4].lastIndexOf(":");
                    this.host = Q[4].substring(0, G), this.port = Q[4].substring(G + 1)
                } else this.host = Q[4]
            }
            if (Q[5]) this.path = Q[5];
            if (Q[6]) this.query = Q[7];
            if (Q[8]) this.fragment = Q[9]
        }
    }
    lF.pattern = /^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/;
    lF.userinfoPattern = /^([^@:]*)(:([^@]*))?@/;
    lF.portPattern = /:\d+$/;
    lF.authorityPattern = /^[^:\/?#]+:\/\//;
    lF.hierarchyPattern = /^[^:\/?#]+:\//;
    lF.percentEncode = function(Q) {
        var B = Q.charCodeAt(0);
        if (B < 256) return "%" + B.toString(16);
        else throw Error("can't percent-encode codepoints > 255 yet")
    };
    lF.prototype = {
        constructor: lF,
        isAbsolute: function() {
            return !!this.scheme
        },
        isAuthorityBased: function() {
            return lF.authorityPattern.test(this.url)
        },
        isHierarchical: function() {
            return lF.hierarchyPattern.test(this.url)
        },
        toString: function() {
            var A = "";
            if (this.scheme !== void 0) A += this.scheme + ":";
            if (this.isAbsolute()) {
                if (A += "//", this.username || this.password) {
                    if (A += this.username || "", this.password) A += ":" + this.password;
                    A += "@"
                }
                if (this.host) A += this.host
            }
            if (this.port !== void 0) A += ":" + this.port;
            if (this.path !== void 0) A += this.path;
            if (this.query !== void 0) A += "?" + this.query;
            if (this.fragment !== void 0) A += "#" + this.fragment;
            return A
        },
        resolve: function(A) {
            var Q = this,
                B = new lF(A),
                G = new lF;
            if (B.scheme !== void 0) G.scheme = B.scheme, G.username = B.username, G.password = B.password, G.host = B.host, G.port = B.port, G.path = Y(B.path), G.query = B.query;
            else if (G.scheme = Q.scheme, B.host !== void 0) G.username = B.username, G.password = B.password, G.host = B.host, G.port = B.port, G.path = Y(B.path), G.query = B.query;
            else if (G.username = Q.username, G.password = Q.password, G.host = Q.host, G.port = Q.port, !B.path)
                if (G.path = Q.path, B.query !== void 0) G.query = B.query;
                else G.query = Q.query;
            else {
                if (B.path.charAt(0) === "/") G.path = Y(B.path);
                else G.path = Z(Q.path, B.path), G.path = Y(G.path);
                G.query = B.query
            }
            return G.fragment = B.fragment, G.toString();

            function Z(J, X) {
                if (Q.host !== void 0 && !Q.path) return "/" + X;
                var I = J.lastIndexOf("/");
                if (I === -1) return X;
                else return J.substring(0, I + 1) + X
            }

            function Y(J) {
                if (!J) return J;
                var X = "";
                while (J.length > 0) {
                    if (J === "." || J === "..") {
                        J = "";
                        break
                    }
                    var I = J.substring(0, 2),
                        W = J.substring(0, 3),
                        K = J.substring(0, 4);
                    if (W === "../") J = J.substring(3);
                    else if (I === "./") J = J.substring(2);
                    else if (W === "/./") J = "/" + J.substring(3);
                    else if (I === "/." && J.length === 2) J = "/";
                    else if (K === "/../" || W === "/.." && J.length === 3) J = "/" + J.substring(4), X = X.replace(/\/?[^\/]*$/, "");
                    else {
                        var V = J.match(/(\/?([^\/]*))/)[0];
                        X += V, J = J.substring(V.length)
                    }
                }
                return X
            }
        }
    }
});
