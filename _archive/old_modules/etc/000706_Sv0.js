var Sv0 = U((Tv0) => {
    Object.defineProperty(Tv0, "__esModule", {
        value: !0
    });
    Tv0.firstValueFrom = void 0;
    var pM9 = Jc(),
        cM9 = m8A();

    function lM9(A, Q) {
        var B = typeof Q === "object";
        return new Promise(function(G, Z) {
            var Y = new cM9.SafeSubscriber({
                next: function(J) {
                    G(J), Y.unsubscribe()
                },
                error: Z,
                complete: function() {
                    if (B) G(Q.defaultValue);
                    else Z(new pM9.EmptyError)
                }
            });
            A.subscribe(Y)
        })
    }
    Tv0.firstValueFrom = lM9
});
