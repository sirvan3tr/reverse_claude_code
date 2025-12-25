var jn2 = U((Rn2) => {
    Object.defineProperty(Rn2, "__esModule", {
        value: !0
    });
    Rn2.createTaskGroup = void 0;
    var et5 = Mn2(),
        Ae5 = function() {
            var A, Q, B = 0;
            return {
                done: function() {
                    return A
                },
                run: function(G) {
                    var Z = G();
                    if ((0, et5.isThenable)(Z)) {
                        if (++B === 1) A = new Promise(function(Y) {
                            return Q = Y
                        });
                        Z.finally(function() {
                            return --B === 0 && Q()
                        })
                    }
                    return Z
                }
            }
        };
    Rn2.createTaskGroup = Ae5
});
