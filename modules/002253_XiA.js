var XiA = U((KUA) => {
    var vqQ = PqQ(),
        kqQ = yqQ();
    Object.keys(vqQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(KUA, A)) Object.defineProperty(KUA, A, {
            enumerable: !0,
            get: function() {
                return vqQ[A]
            }
        })
    });
    Object.keys(kqQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(KUA, A)) Object.defineProperty(KUA, A, {
            enumerable: !0,
            get: function() {
                return kqQ[A]
            }
        })
    })
});
