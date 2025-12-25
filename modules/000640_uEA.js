var uEA = U((d8A) => {
    var SN9 = d8A && d8A.__extends || function() {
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
    Object.defineProperty(d8A, "__esModule", {
        value: !0
    });
    d8A.ConnectableObservable = void 0;
    var xN9 = JZ(),
        Xx0 = uq(),
        yN9 = HgA(),
        vN9 = H9(),
        kN9 = L2(),
        bN9 = function(A) {
            SN9(Q, A);

            function Q(B, G) {
                var Z = A.call(this) || this;
                if (Z.source = B, Z.subjectFactory = G, Z._subject = null, Z._refCount = 0, Z._connection = null, kN9.hasLift(B)) Z.lift = B.lift;
                return Z
            }
            return Q.prototype._subscribe = function(B) {
                return this.getSubject().subscribe(B)
            }, Q.prototype.getSubject = function() {
                var B = this._subject;
                if (!B || B.isStopped) this._subject = this.subjectFactory();
                return this._subject
            }, Q.prototype._teardown = function() {
                this._refCount = 0;
                var B = this._connection;
                this._subject = this._connection = null, B === null || B === void 0 || B.unsubscribe()
            }, Q.prototype.connect = function() {
                var B = this,
                    G = this._connection;
                if (!G) {
                    G = this._connection = new Xx0.Subscription;
                    var Z = this.getSubject();
                    if (G.add(this.source.subscribe(vN9.createOperatorSubscriber(Z, void 0, function() {
                            B._teardown(), Z.complete()
                        }, function(Y) {
                            B._teardown(), Z.error(Y)
                        }, function() {
                            return B._teardown()
                        }))), G.closed) this._connection = null, G = Xx0.Subscription.EMPTY
                }
                return G
            }, Q.prototype.refCount = function() {
                return yN9.refCount()(this)
            }, Q
        }(xN9.Observable);
    d8A.ConnectableObservable = bN9
});
