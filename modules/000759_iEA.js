var iEA = U((Df0) => {
    Object.defineProperty(Df0, "__esModule", {
        value: !0
    });
    Df0.connect = void 0;
    var HP9 = cD(),
        DP9 = D8(),
        FP9 = L2(),
        EP9 = Hf0(),
        zP9 = {
            connector: function() {
                return new HP9.Subject
            }
        };

    function CP9(A, Q) {
        if (Q === void 0) Q = zP9;
        var B = Q.connector;
        return FP9.operate(function(G, Z) {
            var Y = B();
            DP9.innerFrom(A(EP9.fromSubscribable(Y))).subscribe(Z), Z.add(G.subscribe(Y))
        })
    }
    Df0.connect = CP9
});
