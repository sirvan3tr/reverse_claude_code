var jz1 = U((ob0) => {
    Object.defineProperty(ob0, "__esModule", {
        value: !0
    });
    ob0.joinAllInternals = void 0;
    var TT9 = pD(),
        PT9 = Ic(),
        ST9 = gEA(),
        xT9 = Px(),
        yT9 = RgA();

    function vT9(A, Q) {
        return ST9.pipe(yT9.toArray(), xT9.mergeMap(function(B) {
            return A(B)
        }), Q ? PT9.mapOneOrManyArgs(Q) : TT9.identity)
    }
    ob0.joinAllInternals = vT9
});
