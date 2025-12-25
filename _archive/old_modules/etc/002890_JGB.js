var JGB = U((ZGB) => {
    Object.defineProperty(ZGB, "__esModule", {
        value: !0
    });
    ZGB.identity = ZGB.isPromiseLike = void 0;
    var ci8 = (A) => {
        return A !== null && typeof A === "object" && typeof A.then === "function"
    };
    ZGB.isPromiseLike = ci8;

    function li8(A) {
        return A
    }
    ZGB.identity = li8
});
