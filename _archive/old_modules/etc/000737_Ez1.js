var Ez1 = U((Ab0) => {
    Object.defineProperty(Ab0, "__esModule", {
        value: !0
    });
    Ab0.onErrorResumeNext = void 0;
    var Yj9 = JZ(),
        Jj9 = nt(),
        Xj9 = H9(),
        ek0 = dD(),
        Ij9 = D8();

    function Wj9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        var B = Jj9.argsOrArgArray(A);
        return new Yj9.Observable(function(G) {
            var Z = 0,
                Y = function() {
                    if (Z < B.length) {
                        var J = void 0;
                        try {
                            J = Ij9.innerFrom(B[Z++])
                        } catch (I) {
                            Y();
                            return
                        }
                        var X = new Xj9.OperatorSubscriber(G, void 0, ek0.noop, ek0.noop);
                        J.subscribe(X), X.add(Y)
                    } else G.complete()
                };
            Y()
        })
    }
    Ab0.onErrorResumeNext = Wj9
});
