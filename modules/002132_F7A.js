var F7A = U((O$A) => {
    var ZHQ = rVQ(),
        YHQ = GHQ();
    Object.keys(ZHQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(O$A, A)) Object.defineProperty(O$A, A, {
            enumerable: !0,
            get: function() {
                return ZHQ[A]
            }
        })
    });
    Object.keys(YHQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(O$A, A)) Object.defineProperty(O$A, A, {
            enumerable: !0,
            get: function() {
                return YHQ[A]
            }
        })
    })
});
