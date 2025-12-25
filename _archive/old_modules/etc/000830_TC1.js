var TC1 = U((ug0) => {
    Object.defineProperty(ug0, "__esModule", {
        value: !0
    });
    ug0.startWith = void 0;
    var gg0 = cEA(),
        jv9 = KU(),
        Tv9 = L2();

    function Pv9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        var B = jv9.popScheduler(A);
        return Tv9.operate(function(G, Z) {
            (B ? gg0.concat(A, G, B) : gg0.concat(A, G)).subscribe(Z)
        })
    }
    ug0.startWith = Pv9
});
