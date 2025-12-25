var Pz0 = U((JlZ, Gh2) => {
    var Qh2 = rE0(),
        Tc5 = nX1().isApiWritable;
    Gh2.exports = function(A, Q, B, G) {
        var Z = A.ctor;
        if (Z) {
            var Y = A.props || {};
            if (A.attributes)
                for (var J in A.attributes) {
                    var X = A.attributes[J];
                    if (typeof X !== "object" || Array.isArray(X)) X = {
                        type: X
                    };
                    if (!X.name) X.name = J.toLowerCase();
                    Y[J] = Qh2.property(X)
                }
            if (Y.constructor = {
                    value: Z,
                    writable: Tc5
                }, Z.prototype = Object.create((A.superclass || Q).prototype, Y), A.events) Sc5(Z, A.events);
            B[A.name] = Z
        } else Z = Q;
        return (A.tags || A.tag && [A.tag] || []).forEach(function(I) {
            G[I] = Z
        }), Z
    };

    function Bh2(A, Q, B, G) {
        this.body = A, this.document = Q, this.form = B, this.element = G
    }
    Bh2.prototype.build = function() {
        return () => {}
    };

    function Pc5(A, Q, B, G) {
        var Z = A.ownerDocument || Object.create(null),
            Y = A.form || Object.create(null);
        A[Q] = new Bh2(G, Z, Y, A).build()
    }

    function Sc5(A, Q) {
        var B = A.prototype;
        Q.forEach(function(G) {
            Object.defineProperty(B, "on" + G, {
                get: function() {
                    return this._getEventHandler(G)
                },
                set: function(Z) {
                    this._setEventHandler(G, Z)
                }
            }), Qh2.registerChangeHandler(A, "on" + G, Pc5)
        })
    }
});
