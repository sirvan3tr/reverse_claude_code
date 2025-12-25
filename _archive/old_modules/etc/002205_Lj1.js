var Lj1 = U((i$A) => {
    var BCQ = tzQ(),
        GCQ = QCQ();
    Object.keys(BCQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(i$A, A)) Object.defineProperty(i$A, A, {
            enumerable: !0,
            get: function() {
                return BCQ[A]
            }
        })
    });
    Object.keys(GCQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(i$A, A)) Object.defineProperty(i$A, A, {
            enumerable: !0,
            get: function() {
                return GCQ[A]
            }
        })
    })
});
