var tE0 = U((hcZ, db2) => {
    var sE0 = jI();
    db2.exports = mb2;

    function mb2(A, Q) {
        this._getString = A, this._setString = Q, this._length = 0, this._lastStringValue = "", this._update()
    }
    Object.defineProperties(mb2.prototype, {
        length: {
            get: function() {
                return this._length
            }
        },
        item: {
            value: function(A) {
                var Q = pHA(this);
                if (A < 0 || A >= Q.length) return null;
                return Q[A]
            }
        },
        contains: {
            value: function(A) {
                A = String(A);
                var Q = pHA(this);
                return Q.indexOf(A) > -1
            }
        },
        add: {
            value: function() {
                var A = pHA(this);
                for (var Q = 0, B = arguments.length; Q < B; Q++) {
                    var G = IvA(arguments[Q]);
                    if (A.indexOf(G) < 0) A.push(G)
                }
                this._update(A)
            }
        },
        remove: {
            value: function() {
                var A = pHA(this);
                for (var Q = 0, B = arguments.length; Q < B; Q++) {
                    var G = IvA(arguments[Q]),
                        Z = A.indexOf(G);
                    if (Z > -1) A.splice(Z, 1)
                }
                this._update(A)
            }
        },
        toggle: {
            value: function(Q, B) {
                if (Q = IvA(Q), this.contains(Q)) {
                    if (B === void 0 || B === !1) return this.remove(Q), !1;
                    return !0
                } else {
                    if (B === void 0 || B === !0) return this.add(Q), !0;
                    return !1
                }
            }
        },
        replace: {
            value: function(Q, B) {
                if (String(B) === "") sE0.SyntaxError();
                Q = IvA(Q), B = IvA(B);
                var G = pHA(this),
                    Z = G.indexOf(Q);
                if (Z < 0) return !1;
                var Y = G.indexOf(B);
                if (Y < 0) G[Z] = B;
                else if (Z < Y) G[Z] = B, G.splice(Y, 1);
                else G.splice(Z, 1);
                return this._update(G), !0
            }
        },
        toString: {
            value: function() {
                return this._getString()
            }
        },
        value: {
            get: function() {
                return this._getString()
            },
            set: function(A) {
                this._setString(A), this._update()
            }
        },
        _update: {
            value: function(A) {
                if (A) ub2(this, A), this._setString(A.join(" ").trim());
                else ub2(this, pHA(this));
                this._lastStringValue = this._getString()
            }
        }
    });

    function ub2(A, Q) {
        var B = A._length,
            G;
        A._length = Q.length;
        for (G = 0; G < Q.length; G++) A[G] = Q[G];
        for (; G < B; G++) A[G] = void 0
    }

    function IvA(A) {
        if (A = String(A), A === "") sE0.SyntaxError();
        if (/[ \t\r\n\f]/.test(A)) sE0.InvalidCharacterError();
        return A
    }

    function cp5(A) {
        var Q = A._length,
            B = Array(Q);
        for (var G = 0; G < Q; G++) B[G] = A[G];
        return B
    }

    function pHA(A) {
        var Q = A._getString();
        if (Q === A._lastStringValue) return cp5(A);
        var B = Q.replace(/(^[ \t\r\n\f]+)|([ \t\r\n\f]+$)/g, "");
        if (B === "") return [];
        else {
            var G = Object.create(null);
            return B.split(/[ \t\r\n\f]+/g).filter(function(Z) {
                var Y = "$" + Z;
                if (G[Y]) return !1;
                return G[Y] = !0, !0
            })
        }
    }
});
