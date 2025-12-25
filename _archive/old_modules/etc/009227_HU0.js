var HU0 = U((Sn2) => {
    Object.defineProperty(Sn2, "__esModule", {
        value: !0
    });
    Sn2.ensure = Sn2.attempt = void 0;
    var Tn2 = XZ(),
        VU0 = XK1();

    function Qe5(A) {
        return Tn2.__awaiter(this, void 0, void 0, function() {
            var Q;
            return Tn2.__generator(this, function(B) {
                switch (B.label) {
                    case 0:
                        return B.trys.push([0, 2, , 3]), [4, A()];
                    case 1:
                        return [2, B.sent()];
                    case 2:
                        return Q = B.sent(), [2, Promise.reject(Q)];
                    case 3:
                        return [2]
                }
            })
        })
    }

    function Pn2(A, Q) {
        A.log("debug", "plugin", {
            plugin: Q.name
        });
        var B = new Date().getTime(),
            G = Q[A.event.type];
        if (G === void 0) return Promise.resolve(A);
        var Z = Qe5(function() {
            return G.apply(Q, [A])
        }).then(function(Y) {
            var J = new Date().getTime() - B;
            return Y.stats.gauge("plugin_time", J, ["plugin:".concat(Q.name)]), Y
        }).catch(function(Y) {
            if (Y instanceof VU0.ContextCancelation && Y.type === "middleware_cancellation") throw Y;
            if (Y instanceof VU0.ContextCancelation) return A.log("warn", Y.type, {
                plugin: Q.name,
                error: Y
            }), Y;
            return A.log("error", "plugin Error", {
                plugin: Q.name,
                error: Y
            }), A.stats.increment("plugin_error", 1, ["plugin:".concat(Q.name)]), Y
        });
        return Z
    }
    Sn2.attempt = Pn2;

    function Be5(A, Q) {
        return Pn2(A, Q).then(function(B) {
            if (B instanceof VU0.CoreContext) return B;
            A.log("debug", "Context canceled"), A.stats.increment("context_canceled"), A.cancel(B)
        })
    }
    Sn2.ensure = Be5
});
