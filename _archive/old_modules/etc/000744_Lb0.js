var Lb0 = U((qb0) => {
    Object.defineProperty(qb0, "__esModule", {
        value: !0
    });
    qb0.using = void 0;
    var Rj9 = JZ(),
        _j9 = D8(),
        jj9 = Wj();

    function Tj9(A, Q) {
        return new Rj9.Observable(function(B) {
            var G = A(),
                Z = Q(G),
                Y = Z ? _j9.innerFrom(Z) : jj9.EMPTY;
            return Y.subscribe(B),
                function() {
                    if (G) G.unsubscribe()
                }
        })
    }
    qb0.using = Tj9
});
