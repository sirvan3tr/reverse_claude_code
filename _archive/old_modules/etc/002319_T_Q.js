var T_Q = U((TUA) => {
    var __Q = L_Q(),
        j_Q = R_Q();
    Object.keys(__Q).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(TUA, A)) Object.defineProperty(TUA, A, {
            enumerable: !0,
            get: function() {
                return __Q[A]
            }
        })
    });
    Object.keys(j_Q).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(TUA, A)) Object.defineProperty(TUA, A, {
            enumerable: !0,
            get: function() {
                return j_Q[A]
            }
        })
    })
});
