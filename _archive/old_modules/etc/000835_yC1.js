var yC1 = U((tg0) => {
    Object.defineProperty(tg0, "__esModule", {
        value: !0
    });
    tg0.takeUntil = void 0;
    var dv9 = L2(),
        pv9 = H9(),
        cv9 = D8(),
        lv9 = dD();

    function iv9(A) {
        return dv9.operate(function(Q, B) {
            cv9.innerFrom(A).subscribe(pv9.createOperatorSubscriber(B, function() {
                return B.complete()
            }, lv9.noop)), !B.closed && Q.subscribe(B)
        })
    }
    tg0.takeUntil = iv9
});
