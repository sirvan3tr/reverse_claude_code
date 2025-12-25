var DC1 = U((sh0) => {
    Object.defineProperty(sh0, "__esModule", {
        value: !0
    });
    sh0.publishLast = void 0;
    var Ky9 = EgA(),
        Vy9 = uEA();

    function Hy9() {
        return function(A) {
            var Q = new Ky9.AsyncSubject;
            return new Vy9.ConnectableObservable(A, function() {
                return Q
            })
        }
    }
    sh0.publishLast = Hy9
});
