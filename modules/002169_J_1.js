var J_1 = U((b$A) => {
    var cFQ = uFQ(),
        lFQ = pFQ();
    Object.keys(cFQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(b$A, A)) Object.defineProperty(b$A, A, {
            enumerable: !0,
            get: function() {
                return cFQ[A]
            }
        })
    });
    Object.keys(lFQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(b$A, A)) Object.defineProperty(b$A, A, {
            enumerable: !0,
            get: function() {
                return lFQ[A]
            }
        })
    })
});
