var hyQ = U((eUA) => {
    var byQ = xyQ(),
        fyQ = kyQ();
    Object.keys(byQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(eUA, A)) Object.defineProperty(eUA, A, {
            enumerable: !0,
            get: function() {
                return byQ[A]
            }
        })
    });
    Object.keys(fyQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(eUA, A)) Object.defineProperty(eUA, A, {
            enumerable: !0,
            get: function() {
                return fyQ[A]
            }
        })
    })
});
