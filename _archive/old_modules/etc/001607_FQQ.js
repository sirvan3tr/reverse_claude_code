var FQQ = U((kh7, gw1) => {
    var xzA = LA("url"),
        SzA = xzA.URL,
        _Q4 = LA("http"),
        jQ4 = LA("https"),
        xw1 = LA("stream").Writable,
        yw1 = LA("assert"),
        KQQ = WQQ();
    (function() {
        var Q = typeof process < "u",
            B = typeof window < "u" && typeof document < "u",
            G = Ee(Error.captureStackTrace);
        if (!Q && (B || !G)) console.warn("The follow-redirects package should be excluded from browser builds.")
    })();
    var vw1 = !1;
    try {
        yw1(new SzA(""))
    } catch (A) {
        vw1 = A.code === "ERR_INVALID_URL"
    }
    var TQ4 = ["auth", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "hash"],
        kw1 = ["abort", "aborted", "connect", "error", "socket", "timeout"],
        bw1 = Object.create(null);
    kw1.forEach(function(A) {
        bw1[A] = function(Q, B, G) {
            this._redirectable.emit(A, Q, B, G)
        }
    });
    var Tw1 = yzA("ERR_INVALID_URL", "Invalid URL", TypeError),
        Pw1 = yzA("ERR_FR_REDIRECTION_FAILURE", "Redirected request failed"),
        PQ4 = yzA("ERR_FR_TOO_MANY_REDIRECTS", "Maximum number of redirects exceeded", Pw1),
        SQ4 = yzA("ERR_FR_MAX_BODY_LENGTH_EXCEEDED", "Request body larger than maxBodyLength limit"),
        xQ4 = yzA("ERR_STREAM_WRITE_AFTER_END", "write after end"),
        yQ4 = xw1.prototype.destroy || HQQ;

    function VU(A, Q) {
        if (xw1.call(this), this._sanitizeOptions(A), this._options = A, this._ended = !1, this._ending = !1, this._redirectCount = 0, this._redirects = [], this._requestBodyLength = 0, this._requestBodyBuffers = [], Q) this.on("response", Q);
        var B = this;
        this._onNativeResponse = function(G) {
            try {
                B._processResponse(G)
            } catch (Z) {
                B.emit("error", Z instanceof Pw1 ? Z : new Pw1({
                    cause: Z
                }))
            }
        }, this._performRequest()
    }
    VU.prototype = Object.create(xw1.prototype);
    VU.prototype.abort = function() {
        hw1(this._currentRequest), this._currentRequest.abort(), this.emit("abort")
    };
    VU.prototype.destroy = function(A) {
        return hw1(this._currentRequest, A), yQ4.call(this, A), this
    };
    VU.prototype.write = function(A, Q, B) {
        if (this._ending) throw new xQ4;
        if (!Fe(A) && !bQ4(A)) throw TypeError("data should be a string, Buffer or Uint8Array");
        if (Ee(Q)) B = Q, Q = null;
        if (A.length === 0) {
            if (B) B();
            return
        }
        if (this._requestBodyLength + A.length <= this._options.maxBodyLength) this._requestBodyLength += A.length, this._requestBodyBuffers.push({
            data: A,
            encoding: Q
        }), this._currentRequest.write(A, Q, B);
        else this.emit("error", new SQ4), this.abort()
    };
    VU.prototype.end = function(A, Q, B) {
        if (Ee(A)) B = A, A = Q = null;
        else if (Ee(Q)) B = Q, Q = null;
        if (!A) this._ended = this._ending = !0, this._currentRequest.end(null, null, B);
        else {
            var G = this,
                Z = this._currentRequest;
            this.write(A, Q, function() {
                G._ended = !0, Z.end(null, null, B)
            }), this._ending = !0
        }
    };
    VU.prototype.setHeader = function(A, Q) {
        this._options.headers[A] = Q, this._currentRequest.setHeader(A, Q)
    };
    VU.prototype.removeHeader = function(A) {
        delete this._options.headers[A], this._currentRequest.removeHeader(A)
    };
    VU.prototype.setTimeout = function(A, Q) {
        var B = this;

        function G(J) {
            J.setTimeout(A), J.removeListener("timeout", J.destroy), J.addListener("timeout", J.destroy)
        }

        function Z(J) {
            if (B._timeout) clearTimeout(B._timeout);
            B._timeout = setTimeout(function() {
                B.emit("timeout"), Y()
            }, A), G(J)
        }

        function Y() {
            if (B._timeout) clearTimeout(B._timeout), B._timeout = null;
            if (B.removeListener("abort", Y), B.removeListener("error", Y), B.removeListener("response", Y), B.removeListener("close", Y), Q) B.removeListener("timeout", Q);
            if (!B.socket) B._currentRequest.removeListener("socket", Z)
        }
        if (Q) this.on("timeout", Q);
        if (this.socket) Z(this.socket);
        else this._currentRequest.once("socket", Z);
        return this.on("socket", G), this.on("abort", Y), this.on("error", Y), this.on("response", Y), this.on("close", Y), this
    };
    ["flushHeaders", "getHeader", "setNoDelay", "setSocketKeepAlive"].forEach(function(A) {
        VU.prototype[A] = function(Q, B) {
            return this._currentRequest[A](Q, B)
        }
    });
    ["aborted", "connection", "socket"].forEach(function(A) {
        Object.defineProperty(VU.prototype, A, {
            get: function() {
                return this._currentRequest[A]
            }
        })
    });
    VU.prototype._sanitizeOptions = function(A) {
        if (!A.headers) A.headers = {};
        if (A.host) {
            if (!A.hostname) A.hostname = A.host;
            delete A.host
        }
        if (!A.pathname && A.path) {
            var Q = A.path.indexOf("?");
            if (Q < 0) A.pathname = A.path;
            else A.pathname = A.path.substring(0, Q), A.search = A.path.substring(Q)
        }
    };
    VU.prototype._performRequest = function() {
        var A = this._options.protocol,
            Q = this._options.nativeProtocols[A];
        if (!Q) throw TypeError("Unsupported protocol " + A);
        if (this._options.agents) {
            var B = A.slice(0, -1);
            this._options.agent = this._options.agents[B]
        }
        var G = this._currentRequest = Q.request(this._options, this._onNativeResponse);
        G._redirectable = this;
        for (var Z of kw1) G.on(Z, bw1[Z]);
        if (this._currentUrl = /^\//.test(this._options.path) ? xzA.format(this._options) : this._options.path, this._isRedirect) {
            var Y = 0,
                J = this,
                X = this._requestBodyBuffers;
            (function I(W) {
                if (G === J._currentRequest) {
                    if (W) J.emit("error", W);
                    else if (Y < X.length) {
                        var K = X[Y++];
                        if (!G.finished) G.write(K.data, K.encoding, I)
                    } else if (J._ended) G.end()
                }
            })()
        }
    };
    VU.prototype._processResponse = function(A) {
        var Q = A.statusCode;
        if (this._options.trackRedirects) this._redirects.push({
            url: this._currentUrl,
            headers: A.headers,
            statusCode: Q
        });
        var B = A.headers.location;
        if (!B || this._options.followRedirects === !1 || Q < 300 || Q >= 400) {
            A.responseUrl = this._currentUrl, A.redirects = this._redirects, this.emit("response", A), this._requestBodyBuffers = [];
            return
        }
        if (hw1(this._currentRequest), A.destroy(), ++this._redirectCount > this._options.maxRedirects) throw new PQ4;
        var G, Z = this._options.beforeRedirect;
        if (Z) G = Object.assign({
            Host: A.req.getHeader("host")
        }, this._options.headers);
        var Y = this._options.method;
        if ((Q === 301 || Q === 302) && this._options.method === "POST" || Q === 303 && !/^(?:GET|HEAD)$/.test(this._options.method)) this._options.method = "GET", this._requestBodyBuffers = [], jw1(/^content-/i, this._options.headers);
        var J = jw1(/^host$/i, this._options.headers),
            X = fw1(this._currentUrl),
            I = J || X.host,
            W = /^\w+:/.test(B) ? this._currentUrl : xzA.format(Object.assign(X, {
                host: I
            })),
            K = vQ4(B, W);
        if (KQQ("redirecting to", K.href), this._isRedirect = !0, Sw1(K, this._options), K.protocol !== X.protocol && K.protocol !== "https:" || K.host !== I && !kQ4(K.host, I)) jw1(/^(?:(?:proxy-)?authorization|cookie)$/i, this._options.headers);
        if (Ee(Z)) {
            var V = {
                    headers: A.headers,
                    statusCode: Q
                },
                H = {
                    url: W,
                    method: Y,
                    headers: G
                };
            Z(this._options, V, H), this._sanitizeOptions(this._options)
        }
        this._performRequest()
    };

    function VQQ(A) {
        var Q = {
                maxRedirects: 21,
                maxBodyLength: 10485760
            },
            B = {};
        return Object.keys(A).forEach(function(G) {
            var Z = G + ":",
                Y = B[Z] = A[G],
                J = Q[G] = Object.create(Y);

            function X(W, K, V) {
                if (fQ4(W)) W = Sw1(W);
                else if (Fe(W)) W = Sw1(fw1(W));
                else V = K, K = DQQ(W), W = {
                    protocol: Z
                };
                if (Ee(K)) V = K, K = null;
                if (K = Object.assign({
                        maxRedirects: Q.maxRedirects,
                        maxBodyLength: Q.maxBodyLength
                    }, W, K), K.nativeProtocols = B, !Fe(K.host) && !Fe(K.hostname)) K.hostname = "::1";
                return yw1.equal(K.protocol, Z, "protocol mismatch"), KQQ("options", K), new VU(K, V)
            }

            function I(W, K, V) {
                var H = J.request(W, K, V);
                return H.end(), H
            }
            Object.defineProperties(J, {
                request: {
                    value: X,
                    configurable: !0,
                    enumerable: !0,
                    writable: !0
                },
                get: {
                    value: I,
                    configurable: !0,
                    enumerable: !0,
                    writable: !0
                }
            })
        }), Q
    }

    function HQQ() {}

    function fw1(A) {
        var Q;
        if (vw1) Q = new SzA(A);
        else if (Q = DQQ(xzA.parse(A)), !Fe(Q.protocol)) throw new Tw1({
            input: A
        });
        return Q
    }

    function vQ4(A, Q) {
        return vw1 ? new SzA(A, Q) : fw1(xzA.resolve(Q, A))
    }

    function DQQ(A) {
        if (/^\[/.test(A.hostname) && !/^\[[:0-9a-f]+\]$/i.test(A.hostname)) throw new Tw1({
            input: A.href || A
        });
        if (/^\[/.test(A.host) && !/^\[[:0-9a-f]+\](:\d+)?$/i.test(A.host)) throw new Tw1({
            input: A.href || A
        });
        return A
    }

    function Sw1(A, Q) {
        var B = Q || {};
        for (var G of TQ4) B[G] = A[G];
        if (B.hostname.startsWith("[")) B.hostname = B.hostname.slice(1, -1);
        if (B.port !== "") B.port = Number(B.port);
        return B.path = B.search ? B.pathname + B.search : B.pathname, B
    }

    function jw1(A, Q) {
        var B;
        for (var G in Q)
            if (A.test(G)) B = Q[G], delete Q[G];
        return B === null || typeof B > "u" ? void 0 : String(B).trim()
    }

    function yzA(A, Q, B) {
        function G(Z) {
            if (Ee(Error.captureStackTrace)) Error.captureStackTrace(this, this.constructor);
            Object.assign(this, Z || {}), this.code = A, this.message = this.cause ? Q + ": " + this.cause.message : Q
        }
        return G.prototype = new(B || Error), Object.defineProperties(G.prototype, {
            constructor: {
                value: G,
                enumerable: !1
            },
            name: {
                value: "Error [" + A + "]",
                enumerable: !1
            }
        }), G
    }

    function hw1(A, Q) {
        for (var B of kw1) A.removeListener(B, bw1[B]);
        A.on("error", HQQ), A.destroy(Q)
    }

    function kQ4(A, Q) {
        yw1(Fe(A) && Fe(Q));
        var B = A.length - Q.length - 1;
        return B > 0 && A[B] === "." && A.endsWith(Q)
    }

    function Fe(A) {
        return typeof A === "string" || A instanceof String
    }

    function Ee(A) {
        return typeof A === "function"
    }

    function bQ4(A) {
        return typeof A === "object" && "length" in A
    }

    function fQ4(A) {
        return SzA && A instanceof SzA
    }
    gw1.exports = VQQ({
        http: _Q4,
        https: jQ4
    });
    gw1.exports.wrap = VQQ
});
