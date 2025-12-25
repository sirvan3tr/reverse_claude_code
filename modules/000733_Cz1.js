var Cz1 = U((zb0) => {
    Object.defineProperty(zb0, "__esModule", {
        value: !0
    });
    zb0.raceInit = zb0.race = void 0;
    var $j9 = JZ(),
        Fb0 = D8(),
        Uj9 = nt(),
        wj9 = H9();

    function qj9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        return A = Uj9.argsOrArgArray(A), A.length === 1 ? Fb0.innerFrom(A[0]) : new $j9.Observable(Eb0(A))
    }
    zb0.race = qj9;

    function Eb0(A) {
        return function(Q) {
            var B = [],
                G = function(Y) {
                    B.push(Fb0.innerFrom(A[Y]).subscribe(wj9.createOperatorSubscriber(Q, function(J) {
                        if (B) {
                            for (var X = 0; X < B.length; X++) X !== Y && B[X].unsubscribe();
                            B = null
                        }
                        Q.next(J)
                    })))
                };
            for (var Z = 0; B && !Q.closed && Z < A.length; Z++) G(Z)
        }
    }
    zb0.raceInit = Eb0
});
