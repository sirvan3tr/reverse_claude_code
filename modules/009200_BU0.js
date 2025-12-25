var BU0 = U((oi2) => {
    Object.defineProperty(oi2, "__esModule", {
        value: !0
    });
    oi2.invokeCallback = oi2.sleep = oi2.pTimeout = void 0;

    function ni2(A, Q) {
        return new Promise(function(B, G) {
            var Z = setTimeout(function() {
                G(Error("Promise timed out"))
            }, Q);
            A.then(function(Y) {
                return clearTimeout(Z), B(Y)
            }).catch(G)
        })
    }
    oi2.pTimeout = ni2;

    function ai2(A) {
        return new Promise(function(Q) {
            return setTimeout(Q, A)
        })
    }
    oi2.sleep = ai2;

    function Rt5(A, Q, B) {
        var G = function() {
            try {
                return Promise.resolve(Q(A))
            } catch (Z) {
                return Promise.reject(Z)
            }
        };
        return ai2(B).then(function() {
            return ni2(G(), 1000)
        }).catch(function(Z) {
            A === null || A === void 0 || A.log("warn", "Callback Error", {
                error: Z
            }), A === null || A === void 0 || A.stats.increment("callback_error")
        }).then(function() {
            return A
        })
    }
    oi2.invokeCallback = Rt5
});
