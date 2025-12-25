var FgA = U((c8A) => {
    var oN9 = c8A && c8A.__extends || function() {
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
    Object.defineProperty(c8A, "__esModule", {
        value: !0
    });
    c8A.ReplaySubject = void 0;
    var rN9 = cD(),
        sN9 = DgA(),
        tN9 = function(A) {
            oN9(Q, A);

            function Q(B, G, Z) {
                if (B === void 0) B = 1 / 0;
                if (G === void 0) G = 1 / 0;
                if (Z === void 0) Z = sN9.dateTimestampProvider;
                var Y = A.call(this) || this;
                return Y._bufferSize = B, Y._windowTime = G, Y._timestampProvider = Z, Y._buffer = [], Y._infiniteTimeWindow = !0, Y._infiniteTimeWindow = G === 1 / 0, Y._bufferSize = Math.max(1, B), Y._windowTime = Math.max(1, G), Y
            }
            return Q.prototype.next = function(B) {
                var G = this,
                    Z = G.isStopped,
                    Y = G._buffer,
                    J = G._infiniteTimeWindow,
                    X = G._timestampProvider,
                    I = G._windowTime;
                if (!Z) Y.push(B), !J && Y.push(X.now() + I);
                this._trimBuffer(), A.prototype.next.call(this, B)
            }, Q.prototype._subscribe = function(B) {
                this._throwIfClosed(), this._trimBuffer();
                var G = this._innerSubscribe(B),
                    Z = this,
                    Y = Z._infiniteTimeWindow,
                    J = Z._buffer,
                    X = J.slice();
                for (var I = 0; I < X.length && !B.closed; I += Y ? 1 : 2) B.next(X[I]);
                return this._checkFinalizedStatuses(B), G
            }, Q.prototype._trimBuffer = function() {
                var B = this,
                    G = B._bufferSize,
                    Z = B._timestampProvider,
                    Y = B._buffer,
                    J = B._infiniteTimeWindow,
                    X = (J ? 1 : 2) * G;
                if (G < 1 / 0 && X < Y.length && Y.splice(0, Y.length - X), !J) {
                    var I = Z.now(),
                        W = 0;
                    for (var K = 1; K < Y.length && Y[K] <= I; K += 2) W = K;
                    W && Y.splice(0, W + 1)
                }
            }, Q
        }(rN9.Subject);
    c8A.ReplaySubject = tN9
});
