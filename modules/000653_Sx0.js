var Sx0 = U((Tx0) => {
    Object.defineProperty(Tx0, "__esModule", {
        value: !0
    });
    Tx0.TestTools = Tx0.Immediate = void 0;
    var WL9 = 1,
        pE1, zgA = {};

    function jx0(A) {
        if (A in zgA) return delete zgA[A], !0;
        return !1
    }
    Tx0.Immediate = {
        setImmediate: function(A) {
            var Q = WL9++;
            if (zgA[Q] = !0, !pE1) pE1 = Promise.resolve();
            return pE1.then(function() {
                return jx0(Q) && A()
            }), Q
        },
        clearImmediate: function(A) {
            jx0(A)
        }
    };
    Tx0.TestTools = {
        pending: function() {
            return Object.keys(zgA).length
        }
    }
});
