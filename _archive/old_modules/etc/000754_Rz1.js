var Rz1 = U((mb0) => {
    Object.defineProperty(mb0, "__esModule", {
        value: !0
    });
    mb0.catchError = void 0;
    var CT9 = D8(),
        $T9 = H9(),
        UT9 = L2();

    function ub0(A) {
        return UT9.operate(function(Q, B) {
            var G = null,
                Z = !1,
                Y;
            if (G = Q.subscribe($T9.createOperatorSubscriber(B, void 0, void 0, function(J) {
                    if (Y = CT9.innerFrom(A(J, ub0(A)(Q))), G) G.unsubscribe(), G = null, Y.subscribe(B);
                    else Z = !0
                })), Z) G.unsubscribe(), G = null, Y.subscribe(B)
        })
    }
    mb0.catchError = ub0
});
