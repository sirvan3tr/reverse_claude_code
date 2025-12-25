var vk0 = U((xk0) => {
    Object.defineProperty(xk0, "__esModule", {
        value: !0
    });
    xk0.fromEventPattern = void 0;
    var S_9 = JZ(),
        x_9 = vG(),
        y_9 = Ic();

    function Sk0(A, Q, B) {
        if (B) return Sk0(A, Q).pipe(y_9.mapOneOrManyArgs(B));
        return new S_9.Observable(function(G) {
            var Z = function() {
                    var J = [];
                    for (var X = 0; X < arguments.length; X++) J[X] = arguments[X];
                    return G.next(J.length === 1 ? J[0] : J)
                },
                Y = A(Z);
            return x_9.isFunction(Q) ? function() {
                return Q(Z, Y)
            } : void 0
        })
    }
    xk0.fromEventPattern = Sk0
});
