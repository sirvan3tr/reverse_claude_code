var HC1 = U((oh0) => {
    Object.defineProperty(oh0, "__esModule", {
        value: !0
    });
    oh0.publishBehavior = void 0;
    var Xy9 = mE1(),
        Iy9 = uEA();

    function Wy9(A) {
        return function(Q) {
            var B = new Xy9.BehaviorSubject(A);
            return new Iy9.ConnectableObservable(Q, function() {
                return B
            })
        }
    }
    oh0.publishBehavior = Wy9
});
