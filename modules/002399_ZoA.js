var ZoA = U((UAG, OgQ) => {
    var hy = N3(),
        {
            kBodyUsed: MwA
        } = bJ(),
        pf1 = LA("node:assert"),
        {
            InvalidArgumentError: hZ8
        } = o7(),
        gZ8 = LA("node:events"),
        uZ8 = [300, 301, 302, 303, 307, 308],
        qgQ = Symbol("body");
    class df1 {
        constructor(A) {
            this[qgQ] = A, this[MwA] = !1
        }
        async * [Symbol.asyncIterator]() {
            pf1(!this[MwA], "disturbed"), this[MwA] = !0, yield* this[qgQ]
        }
    }
    class LgQ {
        constructor(A, Q, B, G) {
            if (Q != null && (!Number.isInteger(Q) || Q < 0)) throw new hZ8("maxRedirections must be a positive number");
            if (hy.validateHandler(G, B.method, B.upgrade), this.dispatch = A, this.location = null, this.abort = null, this.opts = {
                    ...B,
                    maxRedirections: 0
                }, this.maxRedirections = Q, this.handler = G, this.history = [], this.redirectionLimitReached = !1, hy.isStream(this.opts.body)) {
                if (hy.bodyLength(this.opts.body) === 0) this.opts.body.on("data", function() {
                    pf1(!1)
                });
                if (typeof this.opts.body.readableDidRead !== "boolean") this.opts.body[MwA] = !1, gZ8.prototype.on.call(this.opts.body, "data", function() {
                    this[MwA] = !0
                })
            } else if (this.opts.body && typeof this.opts.body.pipeTo === "function") this.opts.body = new df1(this.opts.body);
            else if (this.opts.body && typeof this.opts.body !== "string" && !ArrayBuffer.isView(this.opts.body) && hy.isIterable(this.opts.body)) this.opts.body = new df1(this.opts.body)
        }
        onConnect(A) {
            this.abort = A, this.handler.onConnect(A, {
                history: this.history
            })
        }
        onUpgrade(A, Q, B) {
            this.handler.onUpgrade(A, Q, B)
        }
        onError(A) {
            this.handler.onError(A)
        }
        onHeaders(A, Q, B, G) {
            if (this.location = this.history.length >= this.maxRedirections || hy.isDisturbed(this.opts.body) ? null : mZ8(A, Q), this.opts.throwOnMaxRedirect && this.history.length >= this.maxRedirections) {
                if (this.request) this.request.abort(Error("max redirects"));
                this.redirectionLimitReached = !0, this.abort(Error("max redirects"));
                return
            }
            if (this.opts.origin) this.history.push(new URL(this.opts.path, this.opts.origin));
            if (!this.location) return this.handler.onHeaders(A, Q, B, G);
            let {
                origin: Z,
                pathname: Y,
                search: J
            } = hy.parseURL(new URL(this.location, this.opts.origin && new URL(this.opts.path, this.opts.origin))), X = J ? `${Y}${J}` : Y;
            if (this.opts.headers = dZ8(this.opts.headers, A === 303, this.opts.origin !== Z), this.opts.path = X, this.opts.origin = Z, this.opts.maxRedirections = 0, this.opts.query = null, A === 303 && this.opts.method !== "HEAD") this.opts.method = "GET", this.opts.body = null
        }
        onData(A) {
            if (this.location);
            else return this.handler.onData(A)
        }
        onComplete(A) {
            if (this.location) this.location = null, this.abort = null, this.dispatch(this.opts, this);
            else this.handler.onComplete(A)
        }
        onBodySent(A) {
            if (this.handler.onBodySent) this.handler.onBodySent(A)
        }
    }

    function mZ8(A, Q) {
        if (uZ8.indexOf(A) === -1) return null;
        for (let B = 0; B < Q.length; B += 2)
            if (Q[B].length === 8 && hy.headerNameToString(Q[B]) === "location") return Q[B + 1]
    }

    function NgQ(A, Q, B) {
        if (A.length === 4) return hy.headerNameToString(A) === "host";
        if (Q && hy.headerNameToString(A).startsWith("content-")) return !0;
        if (B && (A.length === 13 || A.length === 6 || A.length === 19)) {
            let G = hy.headerNameToString(A);
            return G === "authorization" || G === "cookie" || G === "proxy-authorization"
        }
        return !1
    }

    function dZ8(A, Q, B) {
        let G = [];
        if (Array.isArray(A)) {
            for (let Z = 0; Z < A.length; Z += 2)
                if (!NgQ(A[Z], Q, B)) G.push(A[Z], A[Z + 1])
        } else if (A && typeof A === "object") {
            for (let Z of Object.keys(A))
                if (!NgQ(Z, Q, B)) G.push(Z, A[Z])
        } else pf1(A == null, "headers must be an object or an array");
        return G
    }
    OgQ.exports = LgQ
});
