var AC1 = U((Mh0) => {
    Object.defineProperty(Mh0, "__esModule", {
        value: !0
    });
    Mh0.materialize = void 0;
    var ez1 = wgA(),
        wx9 = L2(),
        qx9 = H9();

    function Nx9() {
        return wx9.operate(function(A, Q) {
            A.subscribe(qx9.createOperatorSubscriber(Q, function(B) {
                Q.next(ez1.Notification.createNext(B))
            }, function() {
                Q.next(ez1.Notification.createComplete()), Q.complete()
            }, function(B) {
                Q.next(ez1.Notification.createError(B)), Q.complete()
            }))
        })
    }
    Mh0.materialize = Nx9
});
