var RgA = U((nb0) => {
    Object.defineProperty(nb0, "__esModule", {
        value: !0
    });
    nb0.toArray = void 0;
    var MT9 = at(),
        RT9 = L2(),
        _T9 = function(A, Q) {
            return A.push(Q), A
        };

    function jT9() {
        return RT9.operate(function(A, Q) {
            MT9.reduce(_T9, [])(A).subscribe(Q)
        })
    }
    nb0.toArray = jT9
});
