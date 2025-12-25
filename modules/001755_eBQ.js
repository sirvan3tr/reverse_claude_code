var eBQ = U((yd7, tBQ) => {
    tBQ.exports = K24;
    var W24 = Object.getPrototypeOf || function(A) {
        return A.__proto__
    };

    function K24(A) {
        if (A === null || typeof A !== "object") return A;
        if (A instanceof Object) var Q = {
            __proto__: W24(A)
        };
        else var Q = Object.create(null);
        return Object.getOwnPropertyNames(A).forEach(function(B) {
            Object.defineProperty(Q, B, Object.getOwnPropertyDescriptor(A, B))
        }), Q
    }
});
