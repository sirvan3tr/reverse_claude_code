var Iy0 = U((Yc) => {
    var Jy0 = Yc && Yc.__extends || function() {
        var A = function(Q, B) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(G, Z) {
                G.__proto__ = Z
            } || function(G, Z) {
                for (var Y in Z)
                    if (Object.prototype.hasOwnProperty.call(Z, Y)) G[Y] = Z[Y]
            }, A(Q, B)
        };
        return function(Q, B) {
            if (typeof B !== "function" && B !== null) throw TypeError("Class extends value " + String(B) + " is not a constructor or null");
            A(Q, B);

            function G() {
                this.constructor = Q
            }
            Q.prototype = B === null ? Object.create(B) : (G.prototype = B.prototype, new G)
        }
    }();
    Object.defineProperty(Yc, "__esModule", {
        value: !0
    });
    Yc.VirtualAction = Yc.VirtualTimeScheduler = void 0;
    var lL9 = a8A(),
        iL9 = uq(),
        nL9 = s8A(),
        aL9 = function(A) {
            Jy0(Q, A);

            function Q(B, G) {
                if (B === void 0) B = Xy0;
                if (G === void 0) G = 1 / 0;
                var Z = A.call(this, B, function() {
                    return Z.frame
                }) || this;
                return Z.maxFrames = G, Z.frame = 0, Z.index = -1, Z
            }
            return Q.prototype.flush = function() {
                var B = this,
                    G = B.actions,
                    Z = B.maxFrames,
                    Y, J;
                while ((J = G[0]) && J.delay <= Z)
                    if (G.shift(), this.frame = J.delay, Y = J.execute(J.state, J.delay)) break;
                if (Y) {
                    while (J = G.shift()) J.unsubscribe();
                    throw Y
                }
            }, Q.frameTimeFactor = 10, Q
        }(nL9.AsyncScheduler);
    Yc.VirtualTimeScheduler = aL9;
    var Xy0 = function(A) {
        Jy0(Q, A);

        function Q(B, G, Z) {
            if (Z === void 0) Z = B.index += 1;
            var Y = A.call(this, B, G) || this;
            return Y.scheduler = B, Y.work = G, Y.index = Z, Y.active = !0, Y.index = B.index = Z, Y
        }
        return Q.prototype.schedule = function(B, G) {
            if (G === void 0) G = 0;
            if (Number.isFinite(G)) {
                if (!this.id) return A.prototype.schedule.call(this, B, G);
                this.active = !1;
                var Z = new Q(this.scheduler, this.work);
                return this.add(Z), Z.schedule(B, G)
            } else return iL9.Subscription.EMPTY
        }, Q.prototype.requestAsyncId = function(B, G, Z) {
            if (Z === void 0) Z = 0;
            this.delay = B.frame + Z;
            var Y = B.actions;
            return Y.push(this), Y.sort(Q.sortActions), 1
        }, Q.prototype.recycleAsyncId = function(B, G, Z) {
            if (Z === void 0) Z = 0;
            return
        }, Q.prototype._execute = function(B, G) {
            if (this.active === !0) return A.prototype._execute.call(this, B, G)
        }, Q.sortActions = function(B, G) {
            if (B.delay === G.delay)
                if (B.index === G.index) return 0;
                else if (B.index > G.index) return 1;
            else return -1;
            else if (B.delay > G.delay) return 1;
            else return -1
        }, Q
    }(lL9.AsyncAction);
    Yc.VirtualAction = Xy0
});
