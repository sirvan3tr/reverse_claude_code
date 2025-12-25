var jv0 = U((Rv0) => {
    Object.defineProperty(Rv0, "__esModule", {
        value: !0
    });
    Rv0.lastValueFrom = void 0;
    var mM9 = Jc();

    function dM9(A, Q) {
        var B = typeof Q === "object";
        return new Promise(function(G, Z) {
            var Y = !1,
                J;
            A.subscribe({
                next: function(X) {
                    J = X, Y = !0
                },
                error: Z,
                complete: function() {
                    if (Y) G(J);
                    else if (B) G(Q.defaultValue);
                    else Z(new mM9.EmptyError)
                }
            })
        })
    }
    Rv0.lastValueFrom = dM9
});
