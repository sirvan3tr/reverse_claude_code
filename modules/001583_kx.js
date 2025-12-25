var kx = O(() => {
    vZ();
    GQQ();
    ZQQ = Symbol("internals");
    _zA = class _zA {
        constructor(A) {
            A && this.set(A)
        }
        set(A, Q, B) {
            let G = this;

            function Z(J, X, I) {
                let W = RzA(X);
                if (!W) throw Error("header name must be a non-empty string");
                let K = o1.findKey(G, W);
                if (!K || G[K] === void 0 || I === !0 || I === void 0 && G[K] !== !1) G[K || X] = LmA(J)
            }
            let Y = (J, X) => o1.forEach(J, (I, W) => Z(I, W, X));
            if (o1.isPlainObject(A) || A instanceof this.constructor) Y(A, Q);
            else if (o1.isString(A) && (A = A.trim()) && !CQ4(A)) Y(BQQ(A), Q);
            else if (o1.isHeaders(A))
                for (let [J, X] of A.entries()) Z(X, J, B);
            else A != null && Z(Q, A, B);
            return this
        }
        get(A, Q) {
            if (A = RzA(A), A) {
                let B = o1.findKey(this, A);
                if (B) {
                    let G = this[B];
                    if (!Q) return G;
                    if (Q === !0) return zQ4(G);
                    if (o1.isFunction(Q)) return Q.call(this, G, B);
                    if (o1.isRegExp(Q)) return Q.exec(G);
                    throw TypeError("parser must be boolean|regexp|function")
                }
            }
        }
        has(A, Q) {
            if (A = RzA(A), A) {
                let B = o1.findKey(this, A);
                return !!(B && this[B] !== void 0 && (!Q || Mw1(this, this[B], B, Q)))
            }
            return !1
        }
        delete(A, Q) {
            let B = this,
                G = !1;

            function Z(Y) {
                if (Y = RzA(Y), Y) {
                    let J = o1.findKey(B, Y);
                    if (J && (!Q || Mw1(B, B[J], J, Q))) delete B[J], G = !0
                }
            }
            if (o1.isArray(A)) A.forEach(Z);
            else Z(A);
            return G
        }
        clear(A) {
            let Q = Object.keys(this),
                B = Q.length,
                G = !1;
            while (B--) {
                let Z = Q[B];
                if (!A || Mw1(this, this[Z], Z, A, !0)) delete this[Z], G = !0
            }
            return G
        }
        normalize(A) {
            let Q = this,
                B = {};
            return o1.forEach(this, (G, Z) => {
                let Y = o1.findKey(B, Z);
                if (Y) {
                    Q[Y] = LmA(G), delete Q[Z];
                    return
                }
                let J = A ? $Q4(Z) : String(Z).trim();
                if (J !== Z) delete Q[Z];
                Q[J] = LmA(G), B[J] = !0
            }), this
        }
        concat(...A) {
            return this.constructor.concat(this, ...A)
        }
        toJSON(A) {
            let Q = Object.create(null);
            return o1.forEach(this, (B, G) => {
                B != null && B !== !1 && (Q[G] = A && o1.isArray(B) ? B.join(", ") : B)
            }), Q
        } [Symbol.iterator]() {
            return Object.entries(this.toJSON())[Symbol.iterator]()
        }
        toString() {
            return Object.entries(this.toJSON()).map(([A, Q]) => A + ": " + Q).join(`
`)
        }
        get[Symbol.toStringTag]() {
            return "AxiosHeaders"
        }
        static from(A) {
            return A instanceof this ? A : new this(A)
        }
        static concat(A, ...Q) {
            let B = new this(A);
            return Q.forEach((G) => B.set(G)), B
        }
        static accessor(A) {
            let B = (this[ZQQ] = this[ZQQ] = {
                    accessors: {}
                }).accessors,
                G = this.prototype;

            function Z(Y) {
                let J = RzA(Y);
                if (!B[J]) UQ4(G, Y), B[J] = !0
            }
            return o1.isArray(A) ? A.forEach(Z) : Z(A), this
        }
    };
    _zA.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
    o1.reduceDescriptors(_zA.prototype, ({
        value: A
    }, Q) => {
        let B = Q[0].toUpperCase() + Q.slice(1);
        return {
            get: () => A,
            set(G) {
                this[B] = G
            }
        }
    });
    o1.freezeMethods(_zA);
    HX = _zA
});

