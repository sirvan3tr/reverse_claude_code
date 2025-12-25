var s$0 = U((yi2) => {
    Object.defineProperty(yi2, "__esModule", {
        value: !0
    });
    yi2.isPlainObject = yi2.exists = yi2.isFunction = yi2.isNumber = yi2.isString = void 0;

    function Xt5(A) {
        return typeof A === "string"
    }
    yi2.isString = Xt5;

    function It5(A) {
        return typeof A === "number"
    }
    yi2.isNumber = It5;

    function Wt5(A) {
        return typeof A === "function"
    }
    yi2.isFunction = Wt5;

    function Kt5(A) {
        return A !== void 0 && A !== null
    }
    yi2.exists = Kt5;

    function Vt5(A) {
        return Object.prototype.toString.call(A).slice(8, -1).toLowerCase() === "object"
    }
    yi2.isPlainObject = Vt5
});
