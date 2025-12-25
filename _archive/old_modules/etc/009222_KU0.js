var KU0 = U((Fn2) => {
    Object.defineProperty(Fn2, "__esModule", {
        value: !0
    });
    Fn2.NullStats = Fn2.CoreStats = void 0;
    var WU0 = XZ(),
        dt5 = function(A) {
            var Q = {
                gauge: "g",
                counter: "c"
            };
            return Q[A]
        },
        Dn2 = function() {
            function A() {
                this.metrics = []
            }
            return A.prototype.increment = function(Q, B, G) {
                if (B === void 0) B = 1;
                this.metrics.push({
                    metric: Q,
                    value: B,
                    tags: G !== null && G !== void 0 ? G : [],
                    type: "counter",
                    timestamp: Date.now()
                })
            }, A.prototype.gauge = function(Q, B, G) {
                this.metrics.push({
                    metric: Q,
                    value: B,
                    tags: G !== null && G !== void 0 ? G : [],
                    type: "gauge",
                    timestamp: Date.now()
                })
            }, A.prototype.flush = function() {
                var Q = this.metrics.map(function(B) {
                    return WU0.__assign(WU0.__assign({}, B), {
                        tags: B.tags.join(",")
                    })
                });
                if (console.table) console.table(Q);
                else console.log(Q);
                this.metrics = []
            }, A.prototype.serialize = function() {
                return this.metrics.map(function(Q) {
                    return {
                        m: Q.metric,
                        v: Q.value,
                        t: Q.tags,
                        k: dt5(Q.type),
                        e: Q.timestamp
                    }
                })
            }, A
        }();
    Fn2.CoreStats = Dn2;
    var pt5 = function(A) {
        WU0.__extends(Q, A);

        function Q() {
            return A !== null && A.apply(this, arguments) || this
        }
        return Q.prototype.gauge = function() {
            var B = [];
            for (var G = 0; G < arguments.length; G++) B[G] = arguments[G]
        }, Q.prototype.increment = function() {
            var B = [];
            for (var G = 0; G < arguments.length; G++) B[G] = arguments[G]
        }, Q.prototype.flush = function() {
            var B = [];
            for (var G = 0; G < arguments.length; G++) B[G] = arguments[G]
        }, Q.prototype.serialize = function() {
            var B = [];
            for (var G = 0; G < arguments.length; G++) B[G] = arguments[G];
            return []
        }, Q
    }(Dn2);
    Fn2.NullStats = pt5
});
