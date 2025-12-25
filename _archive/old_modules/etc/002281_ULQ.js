var ULQ = U((zUA) => {
    var CLQ = DLQ(),
        $LQ = zLQ();
    Object.keys(CLQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(zUA, A)) Object.defineProperty(zUA, A, {
            enumerable: !0,
            get: function() {
                return CLQ[A]
            }
        })
    });
    Object.keys($LQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(zUA, A)) Object.defineProperty(zUA, A, {
            enumerable: !0,
            get: function() {
                return $LQ[A]
            }
        })
    })
});
