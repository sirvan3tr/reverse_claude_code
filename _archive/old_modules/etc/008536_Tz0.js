var Tz0 = U((YlZ, Ah2) => {
    var CD = XI1();
    Ah2.exports = CvA;

    function CvA() {}
    CvA.prototype = Object.create(Object.prototype, {
        _url: {
            get: function() {
                return new CD(this.href)
            }
        },
        protocol: {
            get: function() {
                var A = this._url;
                if (A && A.scheme) return A.scheme + ":";
                else return ":"
            },
            set: function(A) {
                var Q = this.href,
                    B = new CD(Q);
                if (B.isAbsolute()) {
                    if (A = A.replace(/:+$/, ""), A = A.replace(/[^-+\.a-zA-Z0-9]/g, CD.percentEncode), A.length > 0) B.scheme = A, Q = B.toString()
                }
                this.href = Q
            }
        },
        host: {
            get: function() {
                var A = this._url;
                if (A.isAbsolute() && A.isAuthorityBased()) return A.host + (A.port ? ":" + A.port : "");
                else return ""
            },
            set: function(A) {
                var Q = this.href,
                    B = new CD(Q);
                if (B.isAbsolute() && B.isAuthorityBased()) {
                    if (A = A.replace(/[^-+\._~!$&'()*,;:=a-zA-Z0-9]/g, CD.percentEncode), A.length > 0) B.host = A, delete B.port, Q = B.toString()
                }
                this.href = Q
            }
        },
        hostname: {
            get: function() {
                var A = this._url;
                if (A.isAbsolute() && A.isAuthorityBased()) return A.host;
                else return ""
            },
            set: function(A) {
                var Q = this.href,
                    B = new CD(Q);
                if (B.isAbsolute() && B.isAuthorityBased()) {
                    if (A = A.replace(/^\/+/, ""), A = A.replace(/[^-+\._~!$&'()*,;:=a-zA-Z0-9]/g, CD.percentEncode), A.length > 0) B.host = A, Q = B.toString()
                }
                this.href = Q
            }
        },
        port: {
            get: function() {
                var A = this._url;
                if (A.isAbsolute() && A.isAuthorityBased() && A.port !== void 0) return A.port;
                else return ""
            },
            set: function(A) {
                var Q = this.href,
                    B = new CD(Q);
                if (B.isAbsolute() && B.isAuthorityBased()) {
                    if (A = "" + A, A = A.replace(/[^0-9].*$/, ""), A = A.replace(/^0+/, ""), A.length === 0) A = "0";
                    if (parseInt(A, 10) <= 65535) B.port = A, Q = B.toString()
                }
                this.href = Q
            }
        },
        pathname: {
            get: function() {
                var A = this._url;
                if (A.isAbsolute() && A.isHierarchical()) return A.path;
                else return ""
            },
            set: function(A) {
                var Q = this.href,
                    B = new CD(Q);
                if (B.isAbsolute() && B.isHierarchical()) {
                    if (A.charAt(0) !== "/") A = "/" + A;
                    A = A.replace(/[^-+\._~!$&'()*,;:=@\/a-zA-Z0-9]/g, CD.percentEncode), B.path = A, Q = B.toString()
                }
                this.href = Q
            }
        },
        search: {
            get: function() {
                var A = this._url;
                if (A.isAbsolute() && A.isHierarchical() && A.query !== void 0) return "?" + A.query;
                else return ""
            },
            set: function(A) {
                var Q = this.href,
                    B = new CD(Q);
                if (B.isAbsolute() && B.isHierarchical()) {
                    if (A.charAt(0) === "?") A = A.substring(1);
                    A = A.replace(/[^-+\._~!$&'()*,;:=@\/?a-zA-Z0-9]/g, CD.percentEncode), B.query = A, Q = B.toString()
                }
                this.href = Q
            }
        },
        hash: {
            get: function() {
                var A = this._url;
                if (A == null || A.fragment == null || A.fragment === "") return "";
                else return "#" + A.fragment
            },
            set: function(A) {
                var Q = this.href,
                    B = new CD(Q);
                if (A.charAt(0) === "#") A = A.substring(1);
                A = A.replace(/[^-+\._~!$&'()*,;:=@\/?a-zA-Z0-9]/g, CD.percentEncode), B.fragment = A, Q = B.toString(), this.href = Q
            }
        },
        username: {
            get: function() {
                var A = this._url;
                return A.username || ""
            },
            set: function(A) {
                var Q = this.href,
                    B = new CD(Q);
                if (B.isAbsolute()) A = A.replace(/[\x00-\x1F\x7F-\uFFFF "#<>?`\/@\\:]/g, CD.percentEncode), B.username = A, Q = B.toString();
                this.href = Q
            }
        },
        password: {
            get: function() {
                var A = this._url;
                return A.password || ""
            },
            set: function(A) {
                var Q = this.href,
                    B = new CD(Q);
                if (B.isAbsolute()) {
                    if (A === "") B.password = null;
                    else A = A.replace(/[\x00-\x1F\x7F-\uFFFF "#<>?`\/@\\]/g, CD.percentEncode), B.password = A;
                    Q = B.toString()
                }
                this.href = Q
            }
        },
        origin: {
            get: function() {
                var A = this._url;
                if (A == null) return "";
                var Q = function(B) {
                    var G = [A.scheme, A.host, +A.port || B];
                    return G[0] + "://" + G[1] + (G[2] === B ? "" : ":" + G[2])
                };
                switch (A.scheme) {
                    case "ftp":
                        return Q(21);
                    case "gopher":
                        return Q(70);
                    case "http":
                    case "ws":
                        return Q(80);
                    case "https":
                    case "wss":
                        return Q(443);
                    default:
                        return A.scheme + "://"
                }
            }
        }
    });
    CvA._inherit = function(A) {
        Object.getOwnPropertyNames(CvA.prototype).forEach(function(Q) {
            if (Q === "constructor" || Q === "href") return;
            var B = Object.getOwnPropertyDescriptor(CvA.prototype, Q);
            Object.defineProperty(A, Q, B)
        })
    }
});
