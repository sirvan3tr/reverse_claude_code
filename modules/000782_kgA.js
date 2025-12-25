var kgA = U((Hh0) => {
    Object.defineProperty(Hh0, "__esModule", {
        value: !0
    });
    Hh0.createFind = Hh0.find = void 0;
    var uS9 = L2(),
        mS9 = H9();

    function dS9(A, Q) {
        return uS9.operate(Vh0(A, Q, "value"))
    }
    Hh0.find = dS9;

    function Vh0(A, Q, B) {
        var G = B === "index";
        return function(Z, Y) {
            var J = 0;
            Z.subscribe(mS9.createOperatorSubscriber(Y, function(X) {
                var I = J++;
                if (A.call(Q, X, I, Z)) Y.next(G ? I : X), Y.complete()
            }, function() {
                Y.next(G ? -1 : void 0), Y.complete()
            }))
        }
    }
    Hh0.createFind = Vh0
});
