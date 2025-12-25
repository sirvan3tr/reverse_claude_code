var XKA = U((f82) => {
    Object.defineProperty(f82, "__esModule", {
        value: !0
    });
    f82.stringArray = f82.array = f82.func = f82.error = f82.number = f82.string = f82.boolean = void 0;

    function M85(A) {
        return A === !0 || A === !1
    }
    f82.boolean = M85;

    function k82(A) {
        return typeof A === "string" || A instanceof String
    }
    f82.string = k82;

    function R85(A) {
        return typeof A === "number" || A instanceof Number
    }
    f82.number = R85;

    function _85(A) {
        return A instanceof Error
    }
    f82.error = _85;

    function j85(A) {
        return typeof A === "function"
    }
    f82.func = j85;

    function b82(A) {
        return Array.isArray(A)
    }
    f82.array = b82;

    function T85(A) {
        return b82(A) && A.every((Q) => k82(Q))
    }
    f82.stringArray = T85
});
