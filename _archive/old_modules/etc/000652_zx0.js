var zx0 = U((Fx0) => {
    Object.defineProperty(Fx0, "__esModule", {
        value: !0
    });
    Fx0.animationFrames = void 0;
    var hN9 = JZ(),
        gN9 = Wx0(),
        Hx0 = bE1();

    function uN9(A) {
        return A ? Dx0(A) : mN9
    }
    Fx0.animationFrames = uN9;

    function Dx0(A) {
        return new hN9.Observable(function(Q) {
            var B = A || gN9.performanceTimestampProvider,
                G = B.now(),
                Z = 0,
                Y = function() {
                    if (!Q.closed) Z = Hx0.animationFrameProvider.requestAnimationFrame(function(J) {
                        Z = 0;
                        var X = B.now();
                        Q.next({
                            timestamp: A ? X : J,
                            elapsed: X - G
                        }), Y()
                    })
                };
            return Y(),
                function() {
                    if (Z) Hx0.animationFrameProvider.cancelAnimationFrame(Z)
                }
        })
    }
    var mN9 = Dx0()
});
