var GoQ = U((_qA) => {
    var QoQ = saQ(),
        BoQ = AoQ();
    Object.keys(QoQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(_qA, A)) Object.defineProperty(_qA, A, {
            enumerable: !0,
            get: function() {
                return QoQ[A]
            }
        })
    });
    Object.keys(BoQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(_qA, A)) Object.defineProperty(_qA, A, {
            enumerable: !0,
            get: function() {
                return BoQ[A]
            }
        })
    })
});
