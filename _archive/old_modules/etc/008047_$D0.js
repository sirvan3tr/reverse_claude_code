var $D0 = U((AS2) => {
    Object.defineProperty(AS2, "__esModule", {
        value: !0
    });
    AS2.Ono = void 0;
    var cJ1 = oP2(),
        eP2 = tP2(),
        Mv5 = dJ1(),
        Rv5 = CD0;
    AS2.Ono = Rv5;

    function CD0(A, Q) {
        Q = eP2.normalizeOptions(Q);

        function B(...G) {
            let {
                originalError: Z,
                props: Y,
                message: J
            } = eP2.normalizeArgs(G, Q), X = new A(J);
            return cJ1.extendError(X, Z, Y)
        }
        return B[Symbol.species] = A, B
    }
    CD0.toJSON = function(Q) {
        return Mv5.toJSON.call(Q)
    };
    CD0.extend = function(Q, B, G) {
        if (G || B instanceof Error) return cJ1.extendError(Q, B, G);
        else if (B) return cJ1.extendError(Q, void 0, B);
        else return cJ1.extendError(Q)
    }
});
