var fE0 = U((jcZ, Kb2) => {
    var Nd = jI(),
        H_ = Kb2.exports = {
            valid: function(A) {
                return Nd.assert(A, "list falsy"), Nd.assert(A._previousSibling, "previous falsy"), Nd.assert(A._nextSibling, "next falsy"), !0
            },
            insertBefore: function(A, Q) {
                Nd.assert(H_.valid(A) && H_.valid(Q));
                var B = A,
                    G = A._previousSibling,
                    Z = Q,
                    Y = Q._previousSibling;
                B._previousSibling = Y, G._nextSibling = Z, Y._nextSibling = B, Z._previousSibling = G, Nd.assert(H_.valid(A) && H_.valid(Q))
            },
            replace: function(A, Q) {
                if (Nd.assert(H_.valid(A) && (Q === null || H_.valid(Q))), Q !== null) H_.insertBefore(Q, A);
                H_.remove(A), Nd.assert(H_.valid(A) && (Q === null || H_.valid(Q)))
            },
            remove: function(A) {
                Nd.assert(H_.valid(A));
                var Q = A._previousSibling;
                if (Q === A) return;
                var B = A._nextSibling;
                Q._nextSibling = B, B._previousSibling = Q, A._previousSibling = A._nextSibling = A, Nd.assert(H_.valid(A))
            }
        }
});
