var Kz1 = U((tv0) => {
    Object.defineProperty(tv0, "__esModule", {
        value: !0
    });
    tv0.argsArgArrayOrObject = void 0;
    var MR9 = Array.isArray,
        RR9 = Object.getPrototypeOf,
        _R9 = Object.prototype,
        jR9 = Object.keys;

    function TR9(A) {
        if (A.length === 1) {
            var Q = A[0];
            if (MR9(Q)) return {
                args: Q,
                keys: null
            };
            if (PR9(Q)) {
                var B = jR9(Q);
                return {
                    args: B.map(function(G) {
                        return Q[G]
                    }),
                    keys: B
                }
            }
        }
        return {
            args: A,
            keys: null
        }
    }
    tv0.argsArgArrayOrObject = TR9;

    function PR9(A) {
        return A && typeof A === "object" && RR9(A) === _R9
    }
});
