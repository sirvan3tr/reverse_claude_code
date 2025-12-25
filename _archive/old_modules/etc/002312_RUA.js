var RUA = U((MUA) => {
    var V_Q = K_Q(),
        H_Q = Dx1();
    Object.keys(V_Q).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(MUA, A)) Object.defineProperty(MUA, A, {
            enumerable: !0,
            get: function() {
                return V_Q[A]
            }
        })
    });
    Object.keys(H_Q).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(MUA, A)) Object.defineProperty(MUA, A, {
            enumerable: !0,
            get: function() {
                return H_Q[A]
            }
        })
    })
});
