var fC1 = U((Ku0) => {
    Object.defineProperty(Ku0, "__esModule", {
        value: !0
    });
    Ku0.TimeInterval = Ku0.timeInterval = void 0;
    var Ik9 = WU(),
        Wk9 = L2(),
        Kk9 = H9();

    function Vk9(A) {
        if (A === void 0) A = Ik9.asyncScheduler;
        return Wk9.operate(function(Q, B) {
            var G = A.now();
            Q.subscribe(Kk9.createOperatorSubscriber(B, function(Z) {
                var Y = A.now(),
                    J = Y - G;
                G = Y, B.next(new Wu0(Z, J))
            }))
        })
    }
    Ku0.timeInterval = Vk9;
    var Wu0 = function() {
        function A(Q, B) {
            this.value = Q, this.interval = B
        }
        return A
    }();
    Ku0.TimeInterval = Wu0
});
