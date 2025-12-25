var JU0 = U((In2) => {
    Object.defineProperty(In2, "__esModule", {
        value: !0
    });
    In2.PriorityQueue = In2.ON_REMOVE_FROM_FUTURE = void 0;
    var vt5 = XZ(),
        kt5 = UDA(),
        bt5 = YU0();
    In2.ON_REMOVE_FROM_FUTURE = "onRemoveFromFuture";
    var ft5 = function(A) {
        vt5.__extends(Q, A);

        function Q(B, G, Z) {
            var Y = A.call(this) || this;
            return Y.future = [], Y.maxAttempts = B, Y.queue = G, Y.seen = Z !== null && Z !== void 0 ? Z : {}, Y
        }
        return Q.prototype.push = function() {
            var B = this,
                G = [];
            for (var Z = 0; Z < arguments.length; Z++) G[Z] = arguments[Z];
            var Y = G.map(function(J) {
                var X = B.updateAttempts(J);
                if (X > B.maxAttempts || B.includes(J)) return !1;
                return B.queue.push(J), !0
            });
            return this.queue = this.queue.sort(function(J, X) {
                return B.getAttempts(J) - B.getAttempts(X)
            }), Y
        }, Q.prototype.pushWithBackoff = function(B) {
            var G = this;
            if (this.getAttempts(B) === 0) return this.push(B)[0];
            var Z = this.updateAttempts(B);
            if (Z > this.maxAttempts || this.includes(B)) return !1;
            var Y = (0, bt5.backoff)({
                attempt: Z - 1
            });
            return setTimeout(function() {
                G.queue.push(B), G.future = G.future.filter(function(J) {
                    return J.id !== B.id
                }), G.emit(In2.ON_REMOVE_FROM_FUTURE)
            }, Y), this.future.push(B), !0
        }, Q.prototype.getAttempts = function(B) {
            var G;
            return (G = this.seen[B.id]) !== null && G !== void 0 ? G : 0
        }, Q.prototype.updateAttempts = function(B) {
            return this.seen[B.id] = this.getAttempts(B) + 1, this.getAttempts(B)
        }, Q.prototype.includes = function(B) {
            return this.queue.includes(B) || this.future.includes(B) || Boolean(this.queue.find(function(G) {
                return G.id === B.id
            })) || Boolean(this.future.find(function(G) {
                return G.id === B.id
            }))
        }, Q.prototype.pop = function() {
            return this.queue.shift()
        }, Object.defineProperty(Q.prototype, "length", {
            get: function() {
                return this.queue.length
            },
            enumerable: !1,
            configurable: !0
        }), Object.defineProperty(Q.prototype, "todo", {
            get: function() {
                return this.queue.length + this.future.length
            },
            enumerable: !1,
            configurable: !0
        }), Q
    }(kt5.Emitter);
    In2.PriorityQueue = ft5
});
