var LoA = U((aAG, $dQ) => {
    var EdQ = Symbol.for("undici.globalDispatcher.1"),
        {
            InvalidArgumentError: UI8
        } = o7(),
        wI8 = pGA();
    if (CdQ() === void 0) zdQ(new wI8);

    function zdQ(A) {
        if (!A || typeof A.dispatch !== "function") throw new UI8("Argument agent must implement Agent");
        Object.defineProperty(globalThis, EdQ, {
            value: A,
            writable: !0,
            enumerable: !1,
            configurable: !1
        })
    }

    function CdQ() {
        return globalThis[EdQ]
    }
    $dQ.exports = {
        setGlobalDispatcher: zdQ,
        getGlobalDispatcher: CdQ
    }
});
