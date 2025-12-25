var Zz1 = U((Fv0) => {
    Object.defineProperty(Fv0, "__esModule", {
        value: !0
    });
    Fv0.throwError = void 0;
    var jM9 = JZ(),
        TM9 = vG();

    function PM9(A, Q) {
        var B = TM9.isFunction(A) ? A : function() {
                return A
            },
            G = function(Z) {
                return Z.error(B())
            };
        return new jM9.Observable(Q ? function(Z) {
            return Q.schedule(G, 0, Z)
        } : G)
    }
    Fv0.throwError = PM9
});
