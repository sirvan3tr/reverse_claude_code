var gEA = U((rS0) => {
    Object.defineProperty(rS0, "__esModule", {
        value: !0
    });
    rS0.pipeFromArray = rS0.pipe = void 0;
    var VN9 = pD();

    function HN9() {
        var A = [];
        for (var Q = 0; Q < arguments.length; Q++) A[Q] = arguments[Q];
        return oS0(A)
    }
    rS0.pipe = HN9;

    function oS0(A) {
        if (A.length === 0) return VN9.identity;
        if (A.length === 1) return A[0];
        return function(B) {
            return A.reduce(function(G, Z) {
                return Z(G)
            }, B)
        }
    }
    rS0.pipeFromArray = oS0
});
