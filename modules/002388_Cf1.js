var Cf1 = U((IAG, IhQ) => {
    var zf1 = Symbol.for("undici.globalOrigin.1");

    function u58() {
        return globalThis[zf1]
    }

    function m58(A) {
        if (A === void 0) {
            Object.defineProperty(globalThis, zf1, {
                value: void 0,
                writable: !0,
                enumerable: !1,
                configurable: !1
            });
            return
        }
        let Q = new URL(A);
        if (Q.protocol !== "http:" && Q.protocol !== "https:") throw TypeError(`Only http & https urls are allowed, received ${Q.protocol}`);
        Object.defineProperty(globalThis, zf1, {
            value: Q,
            writable: !0,
            enumerable: !1,
            configurable: !1
        })
    }
    IhQ.exports = {
        getGlobalOrigin: u58,
        setGlobalOrigin: m58
    }
});
