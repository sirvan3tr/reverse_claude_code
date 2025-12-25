var L2 = U((Bx0) => {
    Object.defineProperty(Bx0, "__esModule", {
        value: !0
    });
    Bx0.operate = Bx0.hasLift = void 0;
    var NN9 = vG();

    function Qx0(A) {
        return NN9.isFunction(A === null || A === void 0 ? void 0 : A.lift)
    }
    Bx0.hasLift = Qx0;

    function LN9(A) {
        return function(Q) {
            if (Qx0(Q)) return Q.lift(function(B) {
                try {
                    return A(B, this)
                } catch (G) {
                    this.error(G)
                }
            });
            throw TypeError("Unable to lift unknown Observable type")
        }
    }
    Bx0.operate = LN9
});
