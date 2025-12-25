var txQ = U((oUA) => {
    var rxQ = ixQ(),
        sxQ = oxQ();
    Object.keys(rxQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(oUA, A)) Object.defineProperty(oUA, A, {
            enumerable: !0,
            get: function() {
                return rxQ[A]
            }
        })
    });
    Object.keys(sxQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(oUA, A)) Object.defineProperty(oUA, A, {
            enumerable: !0,
            get: function() {
                return sxQ[A]
            }
        })
    })
});
