var xC1 = U((rg0) => {
    Object.defineProperty(rg0, "__esModule", {
        value: !0
    });
    rg0.switchScan = void 0;
    var gv9 = C3A(),
        uv9 = L2();

    function mv9(A, Q) {
        return uv9.operate(function(B, G) {
            var Z = Q;
            return gv9.switchMap(function(Y, J) {
                    return A(Z, Y, J)
                }, function(Y, J) {
                    return Z = J, J
                })(B).subscribe(G),
                function() {
                    Z = null
                }
        })
    }
    rg0.switchScan = mv9
});
