var A1A = U((A1G, hdQ) => {
    var {
        kConstruct: xI8
    } = bJ(), {
        kEnumerableProperty: tGA
    } = N3(), {
        iteratorMixin: yI8,
        isValidHeaderName: iwA,
        isValidHeaderValue: ydQ
    } = KN(), {
        webidl: o5
    } = BF(), bh1 = LA("node:assert"), MoA = LA("node:util"), zK = Symbol("headers map"), DN = Symbol("headers map sorted");

    function xdQ(A) {
        return A === 10 || A === 13 || A === 9 || A === 32
    }

    function vdQ(A) {
        let Q = 0,
            B = A.length;
        while (B > Q && xdQ(A.charCodeAt(B - 1))) --B;
        while (B > Q && xdQ(A.charCodeAt(Q))) ++Q;
        return Q === 0 && B === A.length ? A : A.substring(Q, B)
    }

    function kdQ(A, Q) {
        if (Array.isArray(Q))
            for (let B = 0; B < Q.length; ++B) {
                let G = Q[B];
                if (G.length !== 2) throw o5.errors.exception({
                    header: "Headers constructor",
                    message: `expected name/value pair to be length 2, found ${G.length}.`
                });
                fh1(A, G[0], G[1])
            } else if (typeof Q === "object" && Q !== null) {
                let B = Object.keys(Q);
                for (let G = 0; G < B.length; ++G) fh1(A, B[G], Q[B[G]])
            } else throw o5.errors.conversionFailed({
                prefix: "Headers constructor",
                argument: "Argument 1",
                types: ["sequence<sequence<ByteString>>", "record<ByteString, ByteString>"]
            })
    }

    function fh1(A, Q, B) {
        if (B = vdQ(B), !iwA(Q)) throw o5.errors.invalidArgument({
            prefix: "Headers.append",
            value: Q,
            type: "header name"
        });
        else if (!ydQ(B)) throw o5.errors.invalidArgument({
            prefix: "Headers.append",
            value: B,
            type: "header value"
        });
        if (fdQ(A) === "immutable") throw TypeError("immutable");
        return hh1(A).append(Q, B, !1)
    }

    function bdQ(A, Q) {
        return A[0] < Q[0] ? -1 : 1
    }
    class RoA {
        cookies = null;
        constructor(A) {
            if (A instanceof RoA) this[zK] = new Map(A[zK]), this[DN] = A[DN], this.cookies = A.cookies === null ? null : [...A.cookies];
            else this[zK] = new Map(A), this[DN] = null
        }
        contains(A, Q) {
            return this[zK].has(Q ? A : A.toLowerCase())
        }
        clear() {
            this[zK].clear(), this[DN] = null, this.cookies = null
        }
        append(A, Q, B) {
            this[DN] = null;
            let G = B ? A : A.toLowerCase(),
                Z = this[zK].get(G);
            if (Z) {
                let Y = G === "cookie" ? "; " : ", ";
                this[zK].set(G, {
                    name: Z.name,
                    value: `${Z.value}${Y}${Q}`
                })
            } else this[zK].set(G, {
                name: A,
                value: Q
            });
            if (G === "set-cookie")(this.cookies ??= []).push(Q)
        }
        set(A, Q, B) {
            this[DN] = null;
            let G = B ? A : A.toLowerCase();
            if (G === "set-cookie") this.cookies = [Q];
            this[zK].set(G, {
                name: A,
                value: Q
            })
        }
        delete(A, Q) {
            if (this[DN] = null, !Q) A = A.toLowerCase();
            if (A === "set-cookie") this.cookies = null;
            this[zK].delete(A)
        }
        get(A, Q) {
            return this[zK].get(Q ? A : A.toLowerCase())?.value ?? null
        }*[Symbol.iterator]() {
            for (let {
                    0: A,
                    1: {
                        value: Q
                    }
                }
                of this[zK]) yield [A, Q]
        }
        get entries() {
            let A = {};
            if (this[zK].size !== 0)
                for (let {
                        name: Q,
                        value: B
                    }
                    of this[zK].values()) A[Q] = B;
            return A
        }
        rawValues() {
            return this[zK].values()
        }
        get entriesList() {
            let A = [];
            if (this[zK].size !== 0)
                for (let {
                        0: Q,
                        1: {
                            name: B,
                            value: G
                        }
                    }
                    of this[zK])
                    if (Q === "set-cookie")
                        for (let Z of this.cookies) A.push([B, Z]);
                    else A.push([B, G]);
            return A
        }
        toSortedArray() {
            let A = this[zK].size,
                Q = Array(A);
            if (A <= 32) {
                if (A === 0) return Q;
                let B = this[zK][Symbol.iterator](),
                    G = B.next().value;
                Q[0] = [G[0], G[1].value], bh1(G[1].value !== null);
                for (let Z = 1, Y = 0, J = 0, X = 0, I = 0, W, K; Z < A; ++Z) {
                    K = B.next().value, W = Q[Z] = [K[0], K[1].value], bh1(W[1] !== null), X = 0, J = Z;
                    while (X < J)
                        if (I = X + (J - X >> 1), Q[I][0] <= W[0]) X = I + 1;
                        else J = I;
                    if (Z !== I) {
                        Y = Z;
                        while (Y > X) Q[Y] = Q[--Y];
                        Q[X] = W
                    }
                }
                if (!B.next().done) throw TypeError("Unreachable");
                return Q
            } else {
                let B = 0;
                for (let {
                        0: G,
                        1: {
                            value: Z
                        }
                    }
                    of this[zK]) Q[B++] = [G, Z], bh1(Z !== null);
                return Q.sort(bdQ)
            }
        }
    }
    class gE {
        #A;
        #Q;
        constructor(A = void 0) {
            if (o5.util.markAsUncloneable(this), A === xI8) return;
            if (this.#Q = new RoA, this.#A = "none", A !== void 0) A = o5.converters.HeadersInit(A, "Headers contructor", "init"), kdQ(this, A)
        }
        append(A, Q) {
            o5.brandCheck(this, gE), o5.argumentLengthCheck(arguments, 2, "Headers.append");
            let B = "Headers.append";
            return A = o5.converters.ByteString(A, B, "name"), Q = o5.converters.ByteString(Q, B, "value"), fh1(this, A, Q)
        }
        delete(A) {
            o5.brandCheck(this, gE), o5.argumentLengthCheck(arguments, 1, "Headers.delete");
            let Q = "Headers.delete";
            if (A = o5.converters.ByteString(A, Q, "name"), !iwA(A)) throw o5.errors.invalidArgument({
                prefix: "Headers.delete",
                value: A,
                type: "header name"
            });
            if (this.#A === "immutable") throw TypeError("immutable");
            if (!this.#Q.contains(A, !1)) return;
            this.#Q.delete(A, !1)
        }
        get(A) {
            o5.brandCheck(this, gE), o5.argumentLengthCheck(arguments, 1, "Headers.get");
            let Q = "Headers.get";
            if (A = o5.converters.ByteString(A, Q, "name"), !iwA(A)) throw o5.errors.invalidArgument({
                prefix: Q,
                value: A,
                type: "header name"
            });
            return this.#Q.get(A, !1)
        }
        has(A) {
            o5.brandCheck(this, gE), o5.argumentLengthCheck(arguments, 1, "Headers.has");
            let Q = "Headers.has";
            if (A = o5.converters.ByteString(A, Q, "name"), !iwA(A)) throw o5.errors.invalidArgument({
                prefix: Q,
                value: A,
                type: "header name"
            });
            return this.#Q.contains(A, !1)
        }
        set(A, Q) {
            o5.brandCheck(this, gE), o5.argumentLengthCheck(arguments, 2, "Headers.set");
            let B = "Headers.set";
            if (A = o5.converters.ByteString(A, B, "name"), Q = o5.converters.ByteString(Q, B, "value"), Q = vdQ(Q), !iwA(A)) throw o5.errors.invalidArgument({
                prefix: B,
                value: A,
                type: "header name"
            });
            else if (!ydQ(Q)) throw o5.errors.invalidArgument({
                prefix: B,
                value: Q,
                type: "header value"
            });
            if (this.#A === "immutable") throw TypeError("immutable");
            this.#Q.set(A, Q, !1)
        }
        getSetCookie() {
            o5.brandCheck(this, gE);
            let A = this.#Q.cookies;
            if (A) return [...A];
            return []
        }
        get[DN]() {
            if (this.#Q[DN]) return this.#Q[DN];
            let A = [],
                Q = this.#Q.toSortedArray(),
                B = this.#Q.cookies;
            if (B === null || B.length === 1) return this.#Q[DN] = Q;
            for (let G = 0; G < Q.length; ++G) {
                let {
                    0: Z,
                    1: Y
                } = Q[G];
                if (Z === "set-cookie")
                    for (let J = 0; J < B.length; ++J) A.push([Z, B[J]]);
                else A.push([Z, Y])
            }
            return this.#Q[DN] = A
        } [MoA.inspect.custom](A, Q) {
            return Q.depth ??= A, `Headers ${MoA.formatWithOptions(Q,this.#Q.entries)}`
        }
        static getHeadersGuard(A) {
            return A.#A
        }
        static setHeadersGuard(A, Q) {
            A.#A = Q
        }
        static getHeadersList(A) {
            return A.#Q
        }
        static setHeadersList(A, Q) {
            A.#Q = Q
        }
    }
    var {
        getHeadersGuard: fdQ,
        setHeadersGuard: vI8,
        getHeadersList: hh1,
        setHeadersList: kI8
    } = gE;
    Reflect.deleteProperty(gE, "getHeadersGuard");
    Reflect.deleteProperty(gE, "setHeadersGuard");
    Reflect.deleteProperty(gE, "getHeadersList");
    Reflect.deleteProperty(gE, "setHeadersList");
    yI8("Headers", gE, DN, 0, 1);
    Object.defineProperties(gE.prototype, {
        append: tGA,
        delete: tGA,
        get: tGA,
        has: tGA,
        set: tGA,
        getSetCookie: tGA,
        [Symbol.toStringTag]: {
            value: "Headers",
            configurable: !0
        },
        [MoA.inspect.custom]: {
            enumerable: !1
        }
    });
    o5.converters.HeadersInit = function(A, Q, B) {
        if (o5.util.Type(A) === "Object") {
            let G = Reflect.get(A, Symbol.iterator);
            if (!MoA.types.isProxy(A) && G === gE.prototype.entries) try {
                return hh1(A).entriesList
            } catch {}
            if (typeof G === "function") return o5.converters["sequence<sequence<ByteString>>"](A, Q, B, G.bind(A));
            return o5.converters["record<ByteString, ByteString>"](A, Q, B)
        }
        throw o5.errors.conversionFailed({
            prefix: "Headers constructor",
            argument: "Argument 1",
            types: ["sequence<sequence<ByteString>>", "record<ByteString, ByteString>"]
        })
    };
    hdQ.exports = {
        fill: kdQ,
        compareHeaderName: bdQ,
        Headers: gE,
        HeadersList: RoA,
        getHeadersGuard: fdQ,
        setHeadersGuard: vI8,
        setHeadersList: kI8,
        getHeadersList: hh1
    }
});
