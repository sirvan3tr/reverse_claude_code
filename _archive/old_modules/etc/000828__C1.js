var _C1 = U((kg0) => {
    Object.defineProperty(kg0, "__esModule", {
        value: !0
    });
    kg0.skipUntil = void 0;
    var qv9 = L2(),
        vg0 = H9(),
        Nv9 = D8(),
        Lv9 = dD();

    function Ov9(A) {
        return qv9.operate(function(Q, B) {
            var G = !1,
                Z = vg0.createOperatorSubscriber(B, function() {
                    Z === null || Z === void 0 || Z.unsubscribe(), G = !0
                }, Lv9.noop);
            Nv9.innerFrom(A).subscribe(Z), Q.subscribe(vg0.createOperatorSubscriber(B, function(Y) {
                return G && B.next(Y)
            }))
        })
    }
    kg0.skipUntil = Ov9
});
