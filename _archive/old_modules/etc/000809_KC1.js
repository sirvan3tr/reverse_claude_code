var KC1 = U((lh0) => {
    Object.defineProperty(lh0, "__esModule", {
        value: !0
    });
    lh0.pluck = void 0;
    var Qy9 = nf();

    function By9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        var B = A.length;
        if (B === 0) throw Error("list of properties cannot be empty.");
        return Qy9.map(function(G) {
            var Z = G;
            for (var Y = 0; Y < B; Y++) {
                var J = Z === null || Z === void 0 ? void 0 : Z[A[Y]];
                if (typeof J < "u") Z = J;
                else return
            }
            return Z
        })
    }
    lh0.pluck = By9
});
