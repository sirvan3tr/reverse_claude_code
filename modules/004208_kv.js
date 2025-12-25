var kv = U((er1, xjB) => {
    /*! safe-buffer. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> */
    var DQ1 = LA("buffer"),
        vv = DQ1.Buffer;

    function SjB(A, Q) {
        for (var B in A) Q[B] = A[B]
    }
    if (vv.from && vv.alloc && vv.allocUnsafe && vv.allocUnsafeSlow) xjB.exports = DQ1;
    else SjB(DQ1, er1), er1.Buffer = l0A;

    function l0A(A, Q, B) {
        return vv(A, Q, B)
    }
    l0A.prototype = Object.create(vv.prototype);
    SjB(vv, l0A);
    l0A.from = function(A, Q, B) {
        if (typeof A === "number") throw TypeError("Argument must not be a number");
        return vv(A, Q, B)
    };
    l0A.alloc = function(A, Q, B) {
        if (typeof A !== "number") throw TypeError("Argument must be a number");
        var G = vv(A);
        if (Q !== void 0)
            if (typeof B === "string") G.fill(Q, B);
            else G.fill(Q);
        else G.fill(0);
        return G
    };
    l0A.allocUnsafe = function(A) {
        if (typeof A !== "number") throw TypeError("Argument must be a number");
        return vv(A)
    };
    l0A.allocUnsafeSlow = function(A) {
        if (typeof A !== "number") throw TypeError("Argument must be a number");
        return DQ1.SlowBuffer(A)
    }
});
