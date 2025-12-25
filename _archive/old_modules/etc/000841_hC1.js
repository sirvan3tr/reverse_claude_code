var hC1 = U((Hu0) => {
    Object.defineProperty(Hu0, "__esModule", {
        value: !0
    });
    Hu0.timeoutWith = void 0;
    var Dk9 = WU(),
        Fk9 = qgA(),
        Ek9 = dEA();

    function zk9(A, Q, B) {
        var G, Z, Y;
        if (B = B !== null && B !== void 0 ? B : Dk9.async, Fk9.isValidDate(A)) G = A;
        else if (typeof A === "number") Z = A;
        if (Q) Y = function() {
            return Q
        };
        else throw TypeError("No observable provided to switch to");
        if (G == null && Z == null) throw TypeError("No timeout provided.");
        return Ek9.timeout({
            first: G,
            each: Z,
            scheduler: B,
            with: Y
        })
    }
    Hu0.timeoutWith = zk9
});
