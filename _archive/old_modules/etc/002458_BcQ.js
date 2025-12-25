var BcQ = U((D1G, QcQ) => {
    var {
        kConstruct: ewA
    } = coA(), {
        Cache: ioA
    } = AcQ(), {
        webidl: mE
    } = BF(), {
        kEnumerableProperty: AqA
    } = N3();
    class rl {
        #A = new Map;
        constructor() {
            if (arguments[0] !== ewA) mE.illegalConstructor();
            mE.util.markAsUncloneable(this)
        }
        async match(A, Q = {}) {
            if (mE.brandCheck(this, rl), mE.argumentLengthCheck(arguments, 1, "CacheStorage.match"), A = mE.converters.RequestInfo(A), Q = mE.converters.MultiCacheQueryOptions(Q), Q.cacheName != null) {
                if (this.#A.has(Q.cacheName)) {
                    let B = this.#A.get(Q.cacheName);
                    return await new ioA(ewA, B).match(A, Q)
                }
            } else
                for (let B of this.#A.values()) {
                    let Z = await new ioA(ewA, B).match(A, Q);
                    if (Z !== void 0) return Z
                }
        }
        async has(A) {
            mE.brandCheck(this, rl);
            let Q = "CacheStorage.has";
            return mE.argumentLengthCheck(arguments, 1, Q), A = mE.converters.DOMString(A, Q, "cacheName"), this.#A.has(A)
        }
        async open(A) {
            mE.brandCheck(this, rl);
            let Q = "CacheStorage.open";
            if (mE.argumentLengthCheck(arguments, 1, Q), A = mE.converters.DOMString(A, Q, "cacheName"), this.#A.has(A)) {
                let G = this.#A.get(A);
                return new ioA(ewA, G)
            }
            let B = [];
            return this.#A.set(A, B), new ioA(ewA, B)
        }
        async delete(A) {
            mE.brandCheck(this, rl);
            let Q = "CacheStorage.delete";
            return mE.argumentLengthCheck(arguments, 1, Q), A = mE.converters.DOMString(A, Q, "cacheName"), this.#A.delete(A)
        }
        async keys() {
            return mE.brandCheck(this, rl), [...this.#A.keys()]
        }
    }
    Object.defineProperties(rl.prototype, {
        [Symbol.toStringTag]: {
            value: "CacheStorage",
            configurable: !0
        },
        match: AqA,
        has: AqA,
        open: AqA,
        delete: AqA,
        keys: AqA
    });
    QcQ.exports = {
        CacheStorage: rl
    }
});
