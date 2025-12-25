var Tr1 = U((_T, $RB) => {
    Object.defineProperty(_T, "__esModule", {
        value: !0
    });

    function cJA(A) {
        return A && typeof A === "object" && "default" in A ? A.default : A
    }
    var RT = cJA(LA("stream")),
        VRB = cJA(LA("http")),
        AQ1 = cJA(LA("url")),
        HRB = cJA(XRB()),
        KV3 = cJA(LA("https")),
        m0A = cJA(LA("zlib")),
        VV3 = RT.Readable,
        sg = Symbol("buffer"),
        wr1 = Symbol("type");
    class dJA {
        constructor() {
            this[wr1] = "";
            let A = arguments[0],
                Q = arguments[1],
                B = [],
                G = 0;
            if (A) {
                let Y = A,
                    J = Number(Y.length);
                for (let X = 0; X < J; X++) {
                    let I = Y[X],
                        W;
                    if (I instanceof Buffer) W = I;
                    else if (ArrayBuffer.isView(I)) W = Buffer.from(I.buffer, I.byteOffset, I.byteLength);
                    else if (I instanceof ArrayBuffer) W = Buffer.from(I);
                    else if (I instanceof dJA) W = I[sg];
                    else W = Buffer.from(typeof I === "string" ? I : String(I));
                    G += W.length, B.push(W)
                }
            }
            this[sg] = Buffer.concat(B);
            let Z = Q && Q.type !== void 0 && String(Q.type).toLowerCase();
            if (Z && !/[^\u0020-\u007E]/.test(Z)) this[wr1] = Z
        }
        get size() {
            return this[sg].length
        }
        get type() {
            return this[wr1]
        }
        text() {
            return Promise.resolve(this[sg].toString())
        }
        arrayBuffer() {
            let A = this[sg],
                Q = A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength);
            return Promise.resolve(Q)
        }
        stream() {
            let A = new VV3;
            return A._read = function() {}, A.push(this[sg]), A.push(null), A
        }
        toString() {
            return "[object Blob]"
        }
        slice() {
            let A = this.size,
                Q = arguments[0],
                B = arguments[1],
                G, Z;
            if (Q === void 0) G = 0;
            else if (Q < 0) G = Math.max(A + Q, 0);
            else G = Math.min(Q, A);
            if (B === void 0) Z = A;
            else if (B < 0) Z = Math.max(A + B, 0);
            else Z = Math.min(B, A);
            let Y = Math.max(Z - G, 0),
                X = this[sg].slice(G, G + Y),
                I = new dJA([], {
                    type: arguments[2]
                });
            return I[sg] = X, I
        }
    }
    Object.defineProperties(dJA.prototype, {
        size: {
            enumerable: !0
        },
        type: {
            enumerable: !0
        },
        slice: {
            enumerable: !0
        }
    });
    Object.defineProperty(dJA.prototype, Symbol.toStringTag, {
        value: "Blob",
        writable: !1,
        enumerable: !1,
        configurable: !0
    });

    function DF(A, Q, B) {
        if (Error.call(this, A), this.message = A, this.type = Q, B) this.code = this.errno = B.code;
        Error.captureStackTrace(this, this.constructor)
    }
    DF.prototype = Object.create(Error.prototype);
    DF.prototype.constructor = DF;
    DF.prototype.name = "FetchError";
    var Or1;
    try {
        Or1 = (() => {
            throw new Error("Cannot require module " + "encoding");
        })().convert
    } catch (A) {}
    var eg = Symbol("Body internals"),
        IRB = RT.PassThrough;

    function dH(A) {
        var Q = this,
            B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
            G = B.size;
        let Z = G === void 0 ? 0 : G;
        var Y = B.timeout;
        let J = Y === void 0 ? 0 : Y;
        if (A == null) A = null;
        else if (DRB(A)) A = Buffer.from(A.toString());
        else if (bOA(A));
        else if (Buffer.isBuffer(A));
        else if (Object.prototype.toString.call(A) === "[object ArrayBuffer]") A = Buffer.from(A);
        else if (ArrayBuffer.isView(A)) A = Buffer.from(A.buffer, A.byteOffset, A.byteLength);
        else if (A instanceof RT);
        else A = Buffer.from(String(A));
        if (this[eg] = {
                body: A,
                disturbed: !1,
                error: null
            }, this.size = Z, this.timeout = J, A instanceof RT) A.on("error", function(X) {
            let I = X.name === "AbortError" ? X : new DF(`Invalid response body while trying to fetch ${Q.url}: ${X.message}`, "system", X);
            Q[eg].error = I
        })
    }
    dH.prototype = {
        get body() {
            return this[eg].body
        },
        get bodyUsed() {
            return this[eg].disturbed
        },
        arrayBuffer() {
            return uJA.call(this).then(function(A) {
                return A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength)
            })
        },
        blob() {
            let A = this.headers && this.headers.get("content-type") || "";
            return uJA.call(this).then(function(Q) {
                return Object.assign(new dJA([], {
                    type: A.toLowerCase()
                }), {
                    [sg]: Q
                })
            })
        },
        json() {
            var A = this;
            return uJA.call(this).then(function(Q) {
                try {
                    return JSON.parse(Q.toString())
                } catch (B) {
                    return dH.Promise.reject(new DF(`invalid json response body at ${A.url} reason: ${B.message}`, "invalid-json"))
                }
            })
        },
        text() {
            return uJA.call(this).then(function(A) {
                return A.toString()
            })
        },
        buffer() {
            return uJA.call(this)
        },
        textConverted() {
            var A = this;
            return uJA.call(this).then(function(Q) {
                return HV3(Q, A.headers)
            })
        }
    };
    Object.defineProperties(dH.prototype, {
        body: {
            enumerable: !0
        },
        bodyUsed: {
            enumerable: !0
        },
        arrayBuffer: {
            enumerable: !0
        },
        blob: {
            enumerable: !0
        },
        json: {
            enumerable: !0
        },
        text: {
            enumerable: !0
        }
    });
    dH.mixIn = function(A) {
        for (let Q of Object.getOwnPropertyNames(dH.prototype))
            if (!(Q in A)) {
                let B = Object.getOwnPropertyDescriptor(dH.prototype, Q);
                Object.defineProperty(A, Q, B)
            }
    };

    function uJA() {
        var A = this;
        if (this[eg].disturbed) return dH.Promise.reject(TypeError(`body used already for: ${this.url}`));
        if (this[eg].disturbed = !0, this[eg].error) return dH.Promise.reject(this[eg].error);
        let Q = this.body;
        if (Q === null) return dH.Promise.resolve(Buffer.alloc(0));
        if (bOA(Q)) Q = Q.stream();
        if (Buffer.isBuffer(Q)) return dH.Promise.resolve(Q);
        if (!(Q instanceof RT)) return dH.Promise.resolve(Buffer.alloc(0));
        let B = [],
            G = 0,
            Z = !1;
        return new dH.Promise(function(Y, J) {
            let X;
            if (A.timeout) X = setTimeout(function() {
                Z = !0, J(new DF(`Response timeout while trying to fetch ${A.url} (over ${A.timeout}ms)`, "body-timeout"))
            }, A.timeout);
            Q.on("error", function(I) {
                if (I.name === "AbortError") Z = !0, J(I);
                else J(new DF(`Invalid response body while trying to fetch ${A.url}: ${I.message}`, "system", I))
            }), Q.on("data", function(I) {
                if (Z || I === null) return;
                if (A.size && G + I.length > A.size) {
                    Z = !0, J(new DF(`content size at ${A.url} over limit: ${A.size}`, "max-size"));
                    return
                }
                G += I.length, B.push(I)
            }), Q.on("end", function() {
                if (Z) return;
                clearTimeout(X);
                try {
                    Y(Buffer.concat(B, G))
                } catch (I) {
                    J(new DF(`Could not create Buffer from response body for ${A.url}: ${I.message}`, "system", I))
                }
            })
        })
    }

    function HV3(A, Q) {
        if (typeof Or1 !== "function") throw Error("The package `encoding` must be installed to use the textConverted() function");
        let B = Q.get("content-type"),
            G = "utf-8",
            Z, Y;
        if (B) Z = /charset=([^;]*)/i.exec(B);
        if (Y = A.slice(0, 1024).toString(), !Z && Y) Z = /<meta.+?charset=(['"])(.+?)\1/i.exec(Y);
        if (!Z && Y) {
            if (Z = /<meta[\s]+?http-equiv=(['"])content-type\1[\s]+?content=(['"])(.+?)\2/i.exec(Y), !Z) {
                if (Z = /<meta[\s]+?content=(['"])(.+?)\1[\s]+?http-equiv=(['"])content-type\3/i.exec(Y), Z) Z.pop()
            }
            if (Z) Z = /charset=(.*)/i.exec(Z.pop())
        }
        if (!Z && Y) Z = /<\?xml.+?encoding=(['"])(.+?)\1/i.exec(Y);
        if (Z) {
            if (G = Z.pop(), G === "gb2312" || G === "gbk") G = "gb18030"
        }
        return Or1(A, "UTF-8", G).toString()
    }

    function DRB(A) {
        if (typeof A !== "object" || typeof A.append !== "function" || typeof A.delete !== "function" || typeof A.get !== "function" || typeof A.getAll !== "function" || typeof A.has !== "function" || typeof A.set !== "function") return !1;
        return A.constructor.name === "URLSearchParams" || Object.prototype.toString.call(A) === "[object URLSearchParams]" || typeof A.sort === "function"
    }

    function bOA(A) {
        return typeof A === "object" && typeof A.arrayBuffer === "function" && typeof A.type === "string" && typeof A.stream === "function" && typeof A.constructor === "function" && typeof A.constructor.name === "string" && /^(Blob|File)$/.test(A.constructor.name) && /^(Blob|File)$/.test(A[Symbol.toStringTag])
    }

    function FRB(A) {
        let Q, B, G = A.body;
        if (A.bodyUsed) throw Error("cannot clone body after it is used");
        if (G instanceof RT && typeof G.getBoundary !== "function") Q = new IRB, B = new IRB, G.pipe(Q), G.pipe(B), A[eg].body = Q, G = B;
        return G
    }

    function ERB(A) {
        if (A === null) return null;
        else if (typeof A === "string") return "text/plain;charset=UTF-8";
        else if (DRB(A)) return "application/x-www-form-urlencoded;charset=UTF-8";
        else if (bOA(A)) return A.type || null;
        else if (Buffer.isBuffer(A)) return null;
        else if (Object.prototype.toString.call(A) === "[object ArrayBuffer]") return null;
        else if (ArrayBuffer.isView(A)) return null;
        else if (typeof A.getBoundary === "function") return `multipart/form-data;boundary=${A.getBoundary()}`;
        else if (A instanceof RT) return null;
        else return "text/plain;charset=UTF-8"
    }

    function zRB(A) {
        let Q = A.body;
        if (Q === null) return 0;
        else if (bOA(Q)) return Q.size;
        else if (Buffer.isBuffer(Q)) return Q.length;
        else if (Q && typeof Q.getLengthSync === "function") {
            if (Q._lengthRetrievers && Q._lengthRetrievers.length == 0 || Q.hasKnownLength && Q.hasKnownLength()) return Q.getLengthSync();
            return null
        } else return null
    }

    function DV3(A, Q) {
        let B = Q.body;
        if (B === null) A.end();
        else if (bOA(B)) B.stream().pipe(A);
        else if (Buffer.isBuffer(B)) A.write(B), A.end();
        else B.pipe(A)
    }
    dH.Promise = global.Promise;
    var CRB = /[^\^_`a-zA-Z\-0-9!#$%&'*+.|~]/,
        Mr1 = /[^\t\x20-\x7e\x80-\xff]/;

    function vOA(A) {
        if (A = `${A}`, CRB.test(A) || A === "") throw TypeError(`${A} is not a legal HTTP header name`)
    }

    function WRB(A) {
        if (A = `${A}`, Mr1.test(A)) throw TypeError(`${A} is not a legal HTTP header value`)
    }

    function mJA(A, Q) {
        Q = Q.toLowerCase();
        for (let B in A)
            if (B.toLowerCase() === Q) return B;
        return
    }
    var VW = Symbol("map");
    class eM {
        constructor() {
            let A = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : void 0;
            if (this[VW] = Object.create(null), A instanceof eM) {
                let Q = A.raw(),
                    B = Object.keys(Q);
                for (let G of B)
                    for (let Z of Q[G]) this.append(G, Z);
                return
            }
            if (A == null);
            else if (typeof A === "object") {
                let Q = A[Symbol.iterator];
                if (Q != null) {
                    if (typeof Q !== "function") throw TypeError("Header pairs must be iterable");
                    let B = [];
                    for (let G of A) {
                        if (typeof G !== "object" || typeof G[Symbol.iterator] !== "function") throw TypeError("Each header pair must be iterable");
                        B.push(Array.from(G))
                    }
                    for (let G of B) {
                        if (G.length !== 2) throw TypeError("Each header pair must be a name/value tuple");
                        this.append(G[0], G[1])
                    }
                } else
                    for (let B of Object.keys(A)) {
                        let G = A[B];
                        this.append(B, G)
                    }
            } else throw TypeError("Provided initializer must be an object")
        }
        get(A) {
            A = `${A}`, vOA(A);
            let Q = mJA(this[VW], A);
            if (Q === void 0) return null;
            return this[VW][Q].join(", ")
        }
        forEach(A) {
            let Q = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : void 0,
                B = Rr1(this),
                G = 0;
            while (G < B.length) {
                var Z = B[G];
                let Y = Z[0],
                    J = Z[1];
                A.call(Q, J, Y, this), B = Rr1(this), G++
            }
        }
        set(A, Q) {
            A = `${A}`, Q = `${Q}`, vOA(A), WRB(Q);
            let B = mJA(this[VW], A);
            this[VW][B !== void 0 ? B : A] = [Q]
        }
        append(A, Q) {
            A = `${A}`, Q = `${Q}`, vOA(A), WRB(Q);
            let B = mJA(this[VW], A);
            if (B !== void 0) this[VW][B].push(Q);
            else this[VW][A] = [Q]
        }
        has(A) {
            return A = `${A}`, vOA(A), mJA(this[VW], A) !== void 0
        }
        delete(A) {
            A = `${A}`, vOA(A);
            let Q = mJA(this[VW], A);
            if (Q !== void 0) delete this[VW][Q]
        }
        raw() {
            return this[VW]
        }
        keys() {
            return qr1(this, "key")
        }
        values() {
            return qr1(this, "value")
        } [Symbol.iterator]() {
            return qr1(this, "key+value")
        }
    }
    eM.prototype.entries = eM.prototype[Symbol.iterator];
    Object.defineProperty(eM.prototype, Symbol.toStringTag, {
        value: "Headers",
        writable: !1,
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperties(eM.prototype, {
        get: {
            enumerable: !0
        },
        forEach: {
            enumerable: !0
        },
        set: {
            enumerable: !0
        },
        append: {
            enumerable: !0
        },
        has: {
            enumerable: !0
        },
        delete: {
            enumerable: !0
        },
        keys: {
            enumerable: !0
        },
        values: {
            enumerable: !0
        },
        entries: {
            enumerable: !0
        }
    });

    function Rr1(A) {
        let Q = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "key+value";
        return Object.keys(A[VW]).sort().map(Q === "key" ? function(G) {
            return G.toLowerCase()
        } : Q === "value" ? function(G) {
            return A[VW][G].join(", ")
        } : function(G) {
            return [G.toLowerCase(), A[VW][G].join(", ")]
        })
    }
    var _r1 = Symbol("internal");

    function qr1(A, Q) {
        let B = Object.create(jr1);
        return B[_r1] = {
            target: A,
            kind: Q,
            index: 0
        }, B
    }
    var jr1 = Object.setPrototypeOf({
        next() {
            if (!this || Object.getPrototypeOf(this) !== jr1) throw TypeError("Value of `this` is not a HeadersIterator");
            var A = this[_r1];
            let {
                target: Q,
                kind: B,
                index: G
            } = A, Z = Rr1(Q, B), Y = Z.length;
            if (G >= Y) return {
                value: void 0,
                done: !0
            };
            return this[_r1].index = G + 1, {
                value: Z[G],
                done: !1
            }
        }
    }, Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]())));
    Object.defineProperty(jr1, Symbol.toStringTag, {
        value: "HeadersIterator",
        writable: !1,
        enumerable: !1,
        configurable: !0
    });

    function FV3(A) {
        let Q = Object.assign({
                __proto__: null
            }, A[VW]),
            B = mJA(A[VW], "Host");
        if (B !== void 0) Q[B] = Q[B][0];
        return Q
    }

    function EV3(A) {
        let Q = new eM;
        for (let B of Object.keys(A)) {
            if (CRB.test(B)) continue;
            if (Array.isArray(A[B]))
                for (let G of A[B]) {
                    if (Mr1.test(G)) continue;
                    if (Q[VW][B] === void 0) Q[VW][B] = [G];
                    else Q[VW][B].push(G)
                } else if (!Mr1.test(A[B])) Q[VW][B] = [A[B]]
        }
        return Q
    }
    var $n = Symbol("Response internals"),
        zV3 = VRB.STATUS_CODES;
    class tM {
        constructor() {
            let A = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : null,
                Q = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            dH.call(this, A, Q);
            let B = Q.status || 200,
                G = new eM(Q.headers);
            if (A != null && !G.has("Content-Type")) {
                let Z = ERB(A);
                if (Z) G.append("Content-Type", Z)
            }
            this[$n] = {
                url: Q.url,
                status: B,
                statusText: Q.statusText || zV3[B],
                headers: G,
                counter: Q.counter
            }
        }
        get url() {
            return this[$n].url || ""
        }
        get status() {
            return this[$n].status
        }
        get ok() {
            return this[$n].status >= 200 && this[$n].status < 300
        }
        get redirected() {
            return this[$n].counter > 0
        }
        get statusText() {
            return this[$n].statusText
        }
        get headers() {
            return this[$n].headers
        }
        clone() {
            return new tM(FRB(this), {
                url: this.url,
                status: this.status,
                statusText: this.statusText,
                headers: this.headers,
                ok: this.ok,
                redirected: this.redirected
            })
        }
    }
    dH.mixIn(tM.prototype);
    Object.defineProperties(tM.prototype, {
        url: {
            enumerable: !0
        },
        status: {
            enumerable: !0
        },
        ok: {
            enumerable: !0
        },
        redirected: {
            enumerable: !0
        },
        statusText: {
            enumerable: !0
        },
        headers: {
            enumerable: !0
        },
        clone: {
            enumerable: !0
        }
    });
    Object.defineProperty(tM.prototype, Symbol.toStringTag, {
        value: "Response",
        writable: !1,
        enumerable: !1,
        configurable: !0
    });
    var tg = Symbol("Request internals"),
        CV3 = AQ1.URL || HRB.URL,
        $V3 = AQ1.parse,
        UV3 = AQ1.format;

    function Nr1(A) {
        if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.exec(A)) A = new CV3(A).toString();
        return $V3(A)
    }
    var wV3 = "destroy" in RT.Readable.prototype;

    function e01(A) {
        return typeof A === "object" && typeof A[tg] === "object"
    }

    function qV3(A) {
        let Q = A && typeof A === "object" && Object.getPrototypeOf(A);
        return !!(Q && Q.constructor.name === "AbortSignal")
    }
    class wn {
        constructor(A) {
            let Q = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                B;
            if (!e01(A)) {
                if (A && A.href) B = Nr1(A.href);
                else B = Nr1(`${A}`);
                A = {}
            } else B = Nr1(A.url);
            let G = Q.method || A.method || "GET";
            if (G = G.toUpperCase(), (Q.body != null || e01(A) && A.body !== null) && (G === "GET" || G === "HEAD")) throw TypeError("Request with GET/HEAD method cannot have body");
            let Z = Q.body != null ? Q.body : e01(A) && A.body !== null ? FRB(A) : null;
            dH.call(this, Z, {
                timeout: Q.timeout || A.timeout || 0,
                size: Q.size || A.size || 0
            });
            let Y = new eM(Q.headers || A.headers || {});
            if (Z != null && !Y.has("Content-Type")) {
                let X = ERB(Z);
                if (X) Y.append("Content-Type", X)
            }
            let J = e01(A) ? A.signal : null;
            if ("signal" in Q) J = Q.signal;
            if (J != null && !qV3(J)) throw TypeError("Expected signal to be an instanceof AbortSignal");
            this[tg] = {
                method: G,
                redirect: Q.redirect || A.redirect || "follow",
                headers: Y,
                parsedURL: B,
                signal: J
            }, this.follow = Q.follow !== void 0 ? Q.follow : A.follow !== void 0 ? A.follow : 20, this.compress = Q.compress !== void 0 ? Q.compress : A.compress !== void 0 ? A.compress : !0, this.counter = Q.counter || A.counter || 0, this.agent = Q.agent || A.agent
        }
        get method() {
            return this[tg].method
        }
        get url() {
            return UV3(this[tg].parsedURL)
        }
        get headers() {
            return this[tg].headers
        }
        get redirect() {
            return this[tg].redirect
        }
        get signal() {
            return this[tg].signal
        }
        clone() {
            return new wn(this)
        }
    }
    dH.mixIn(wn.prototype);
    Object.defineProperty(wn.prototype, Symbol.toStringTag, {
        value: "Request",
        writable: !1,
        enumerable: !1,
        configurable: !0
    });
    Object.defineProperties(wn.prototype, {
        method: {
            enumerable: !0
        },
        url: {
            enumerable: !0
        },
        headers: {
            enumerable: !0
        },
        redirect: {
            enumerable: !0
        },
        clone: {
            enumerable: !0
        },
        signal: {
            enumerable: !0
        }
    });

    function NV3(A) {
        let Q = A[tg].parsedURL,
            B = new eM(A[tg].headers);
        if (!B.has("Accept")) B.set("Accept", "*/*");
        if (!Q.protocol || !Q.hostname) throw TypeError("Only absolute URLs are supported");
        if (!/^https?:$/.test(Q.protocol)) throw TypeError("Only HTTP(S) protocols are supported");
        if (A.signal && A.body instanceof RT.Readable && !wV3) throw Error("Cancellation of streamed requests with AbortSignal is not supported in node < 8");
        let G = null;
        if (A.body == null && /^(POST|PUT)$/i.test(A.method)) G = "0";
        if (A.body != null) {
            let Y = zRB(A);
            if (typeof Y === "number") G = String(Y)
        }
        if (G) B.set("Content-Length", G);
        if (!B.has("User-Agent")) B.set("User-Agent", "node-fetch/1.0 (+https://github.com/bitinn/node-fetch)");
        if (A.compress && !B.has("Accept-Encoding")) B.set("Accept-Encoding", "gzip,deflate");
        let Z = A.agent;
        if (typeof Z === "function") Z = Z(Q);
        return Object.assign({}, Q, {
            method: A.method,
            headers: FV3(B),
            agent: Z
        })
    }

    function pJA(A) {
        Error.call(this, A), this.type = "aborted", this.message = A, Error.captureStackTrace(this, this.constructor)
    }
    pJA.prototype = Object.create(Error.prototype);
    pJA.prototype.constructor = pJA;
    pJA.prototype.name = "AbortError";
    var kOA = AQ1.URL || HRB.URL,
        KRB = RT.PassThrough,
        LV3 = function(Q, B) {
            let G = new kOA(B).hostname,
                Z = new kOA(Q).hostname;
            return G === Z || G[G.length - Z.length - 1] === "." && G.endsWith(Z)
        },
        OV3 = function(Q, B) {
            let G = new kOA(B).protocol,
                Z = new kOA(Q).protocol;
            return G === Z
        };

    function Un(A, Q) {
        if (!Un.Promise) throw Error("native promise missing, set fetch.Promise to your favorite alternative");
        return dH.Promise = Un.Promise, new Un.Promise(function(B, G) {
            let Z = new wn(A, Q),
                Y = NV3(Z),
                J = (Y.protocol === "https:" ? KV3 : VRB).request,
                X = Z.signal,
                I = null,
                W = function() {
                    let E = new pJA("The user aborted a request.");
                    if (G(E), Z.body && Z.body instanceof RT.Readable) Lr1(Z.body, E);
                    if (!I || !I.body) return;
                    I.body.emit("error", E)
                };
            if (X && X.aborted) {
                W();
                return
            }
            let K = function() {
                    W(), D()
                },
                V = J(Y),
                H;
            if (X) X.addEventListener("abort", K);

            function D() {
                if (V.abort(), X) X.removeEventListener("abort", K);
                clearTimeout(H)
            }
            if (Z.timeout) V.once("socket", function(F) {
                H = setTimeout(function() {
                    G(new DF(`network timeout at: ${Z.url}`, "request-timeout")), D()
                }, Z.timeout)
            });
            if (V.on("error", function(F) {
                    if (G(new DF(`request to ${Z.url} failed, reason: ${F.message}`, "system", F)), I && I.body) Lr1(I.body, F);
                    D()
                }), MV3(V, function(F) {
                    if (X && X.aborted) return;
                    if (I && I.body) Lr1(I.body, F)
                }), parseInt(process.version.substring(1)) < 14) V.on("socket", function(F) {
                F.addListener("close", function(E) {
                    let z = F.listenerCount("data") > 0;
                    if (I && z && !E && !(X && X.aborted)) {
                        let $ = Error("Premature close");
                        $.code = "ERR_STREAM_PREMATURE_CLOSE", I.body.emit("error", $)
                    }
                })
            });
            V.on("response", function(F) {
                clearTimeout(H);
                let E = EV3(F.headers);
                if (Un.isRedirect(F.statusCode)) {
                    let M = E.get("Location"),
                        R = null;
                    try {
                        R = M === null ? null : new kOA(M, Z.url).toString()
                    } catch (j) {
                        if (Z.redirect !== "manual") {
                            G(new DF(`uri requested responds with an invalid redirect URL: ${M}`, "invalid-redirect")), D();
                            return
                        }
                    }
                    switch (Z.redirect) {
                        case "error":
                            G(new DF(`uri requested responds with a redirect, redirect mode is set to error: ${Z.url}`, "no-redirect")), D();
                            return;
                        case "manual":
                            if (R !== null) try {
                                E.set("Location", R)
                            } catch (P) {
                                G(P)
                            }
                            break;
                        case "follow":
                            if (R === null) break;
                            if (Z.counter >= Z.follow) {
                                G(new DF(`maximum redirect reached at: ${Z.url}`, "max-redirect")), D();
                                return
                            }
                            let j = {
                                headers: new eM(Z.headers),
                                follow: Z.follow,
                                counter: Z.counter + 1,
                                agent: Z.agent,
                                compress: Z.compress,
                                method: Z.method,
                                body: Z.body,
                                signal: Z.signal,
                                timeout: Z.timeout,
                                size: Z.size
                            };
                            if (!LV3(Z.url, R) || !OV3(Z.url, R))
                                for (let P of ["authorization", "www-authenticate", "cookie", "cookie2"]) j.headers.delete(P);
                            if (F.statusCode !== 303 && Z.body && zRB(Z) === null) {
                                G(new DF("Cannot follow redirect with body being a readable stream", "unsupported-redirect")), D();
                                return
                            }
                            if (F.statusCode === 303 || (F.statusCode === 301 || F.statusCode === 302) && Z.method === "POST") j.method = "GET", j.body = void 0, j.headers.delete("content-length");
                            B(Un(new wn(R, j))), D();
                            return
                    }
                }
                F.once("end", function() {
                    if (X) X.removeEventListener("abort", K)
                });
                let z = F.pipe(new KRB),
                    $ = {
                        url: Z.url,
                        status: F.statusCode,
                        statusText: F.statusMessage,
                        headers: E,
                        size: Z.size,
                        timeout: Z.timeout,
                        counter: Z.counter
                    },
                    L = E.get("Content-Encoding");
                if (!Z.compress || Z.method === "HEAD" || L === null || F.statusCode === 204 || F.statusCode === 304) {
                    I = new tM(z, $), B(I);
                    return
                }
                let N = {
                    flush: m0A.Z_SYNC_FLUSH,
                    finishFlush: m0A.Z_SYNC_FLUSH
                };
                if (L == "gzip" || L == "x-gzip") {
                    z = z.pipe(m0A.createGunzip(N)), I = new tM(z, $), B(I);
                    return
                }
                if (L == "deflate" || L == "x-deflate") {
                    let M = F.pipe(new KRB);
                    M.once("data", function(R) {
                        if ((R[0] & 15) === 8) z = z.pipe(m0A.createInflate());
                        else z = z.pipe(m0A.createInflateRaw());
                        I = new tM(z, $), B(I)
                    }), M.on("end", function() {
                        if (!I) I = new tM(z, $), B(I)
                    });
                    return
                }
                if (L == "br" && typeof m0A.createBrotliDecompress === "function") {
                    z = z.pipe(m0A.createBrotliDecompress()), I = new tM(z, $), B(I);
                    return
                }
                I = new tM(z, $), B(I)
            }), DV3(V, Z)
        })
    }

    function MV3(A, Q) {
        let B;
        A.on("socket", function(G) {
            B = G
        }), A.on("response", function(G) {
            let Z = G.headers;
            if (Z["transfer-encoding"] === "chunked" && !Z["content-length"]) G.once("close", function(Y) {
                if (B && B.listenerCount("data") > 0 && !Y) {
                    let X = Error("Premature close");
                    X.code = "ERR_STREAM_PREMATURE_CLOSE", Q(X)
                }
            })
        })
    }

    function Lr1(A, Q) {
        if (A.destroy) A.destroy(Q);
        else A.emit("error", Q), A.end()
    }
    Un.isRedirect = function(A) {
        return A === 301 || A === 302 || A === 303 || A === 307 || A === 308
    };
    Un.Promise = global.Promise;
    $RB.exports = _T = Un;
    Object.defineProperty(_T, "__esModule", {
        value: !0
    });
    _T.default = _T;
    _T.Headers = eM;
    _T.Request = wn;
    _T.Response = tM;
    _T.FetchError = DF;
    _T.AbortError = pJA
});
