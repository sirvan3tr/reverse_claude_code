var SgA = U((xf0) => {
    Object.defineProperty(xf0, "__esModule", {
        value: !0
    });
    xf0.delayWhen = void 0;
    var mP9 = cEA(),
        Pf0 = F3A(),
        dP9 = TgA(),
        pP9 = PgA(),
        cP9 = Px(),
        lP9 = D8();

    function Sf0(A, Q) {
        if (Q) return function(B) {
            return mP9.concat(Q.pipe(Pf0.take(1), dP9.ignoreElements()), B.pipe(Sf0(A)))
        };
        return cP9.mergeMap(function(B, G) {
            return lP9.innerFrom(A(B, G)).pipe(Pf0.take(1), pP9.mapTo(B))
        })
    }
    xf0.delayWhen = Sf0
});
