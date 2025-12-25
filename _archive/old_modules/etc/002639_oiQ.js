var oiQ = U((qqA) => {
    var niQ = piQ(),
        aiQ = iiQ();
    Object.keys(niQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(qqA, A)) Object.defineProperty(qqA, A, {
            enumerable: !0,
            get: function() {
                return niQ[A]
            }
        })
    });
    Object.keys(aiQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(qqA, A)) Object.defineProperty(qqA, A, {
            enumerable: !0,
            get: function() {
                return aiQ[A]
            }
        })
    })
});
